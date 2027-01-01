import{i as Ge}from"./solFrais-DSa8YDBy.js";import{p as pt,b as je}from"./etapes20-CrQ8RcRc.js";import{s as ht,l as dt,h as Te,a as ze,o as mt}from"./allege18-Bp4yijvO.js";import{d as gt}from"./textureBudget-6afHhoj4.js";import{p as wt}from"./rendu18-BMusZFWt.js";import{a as vt}from"./packed-aqVrSOWM.js";import{A as Fe,z as Oe,W as xt,X as yt,Y as bt,N as St,O as Mt,Z as kt,h as We,_ as Ct,$ as $t,V as Xe,a0 as Pt,a1 as Dt,a2 as Rt,o as At,a3 as Gt,a4 as jt,a5 as Tt,a6 as zt,b as Ft,a7 as be,d as Ot,e as Wt,a8 as _t,a as Et,a9 as Lt,u as Vt,p as It}from"./hilllights-DSTKWIDl.js";import{aa as Pa}from"./hilllights-DSTKWIDl.js";import{p as Zt,e as Ut,b as qt}from"./parking20-BN2yeWuT.js";import{R as Bt,T as _e,U as Nt,V as Xt,W as Yt,X as Ht,Y as Kt,h as Qt,M as Jt,t as es,v as ts,Z as ss,_ as as,$ as os}from"./meadow-_yDHOsv3.js";import{c as ns,t as rs}from"./climate10-BWEWV3ob.js";import{i as ls,h as is}from"./aussetPlan13-Drfanal1.js";import{w as cs,c as fs}from"./cloudField-DnfQBh12.js";import{d as us,a as ps}from"./sunlight-dDhdidMr.js";import{c as hs}from"./contact-Bpxi42FC.js";import{r as Ee,a as ds}from"./continuity-QkUBMWmo.js";import{y as Ye,_ as ms,ai as Le,v as gs,aJ as ws,aN as Ve,G as te,a as de,M as me,ac as vs,r as Me,b as ke,P as xs,ad as ys,g as Ce,J as H,B as Y,w as se,a0 as bs,V as L,f as $e,Q as we,z as Ie,C as he,aa as Ss,u as Ms,X as ks,bN as Ze,Y as Cs}from"./three.core-DkPaGrwO.js";import{f as $s,l as He,s as Ps}from"./grove-CUKP0m_7.js";import{m as le}from"./BufferGeometryUtils-DUaUCDLR.js";import{detailTexture as Ue,strips as qe,rand as N}from"./streets-Dx9BuVhy.js";import"./calme17-BWXC5O3o.js";import"./mobile12-CWlPrZp-.js";import"./preload-helper-BonOxl-O.js";import"./three.module-C5UKbI7d.js";import"./reserve-CTKn3WQ6.js";import"./gare-Dpt9Dnwl.js";import"./lanterns-CRXZawT2.js";const Ke=[32,13.1,12.6,13.2],Qe=[30.5,12.6,9.05,7.75],Je=[33,-1.95,11.3,1.5],et=[9.6,-4.8,12,4.9],tt=[9.75,-5.4,9.65,3],ne=(u,s,[a,t,e,r])=>Math.abs(u-a)<e&&Math.abs(s-t)<r;function Be(u,s){if(u<=-403||u>=-344||s<=-186||s>=-148)return;const a=u+395.9,t=s+168.1,e=.93538826*a+.35362239*t,r=.35362239*a-.93538826*t;if(ne(e,r,Qe)||ne(e,r,Je)||ne(e,r,tt))return"grass";if(ne(e,r,Ke)||ne(e,r,et))return"stone"}const re=([u,s,a,t])=>`cover19(h19,vec4(${[u,s,a,t].map(e=>e.toFixed(3)).join(",")}))`,Ds=`float cover19(vec2 q,vec4 r){vec2 d=abs(q-r.xy)-r.zw;return clamp(.5-max(d.x,d.y)/.16,0.,1.);}
`,Rs=`
  if(wp.x> -403. && wp.x< -344. && wp.y> -186. && wp.y< -148.){
    vec2 q19=wp-vec2(-395.9,-168.1);
    vec2 h19=vec2(dot(q19,vec2(.93538826,.35362239)),dot(q19,vec2(.35362239,-.93538826)));
    float slab19=max(${re(Ke)},${re(et)}),lawn19=max(${re(Qe)},max(${re(Je)},${re(tt)}));
    s=mix(mix(s,vec3(0.,1.,0.),slab19),vec3(0.,0.,1.),lawn19);
    p*=1.-max(slab19,lawn19);
  }
`;function As(u,s,a,t){const e=s[0]-u[0],r=s[1]-u[1],i=Math.hypot(e,r),v=t(...u),x=t(...s),g=(v+x)*.5,b=i+.12,w=Math.max(-.65,Math.min(.65,(x-v)/Math.max(.05,i))),M=(u[0]+s[0])/2,k=(u[1]+s[1])/2,R=e/(i||1),m=r/(i||1);let p=Math.min(g,t(M,k))-.11;const y=Math.max(2,Math.ceil(b/.32));for(let D=0;D<=y;D++){const S=(D/y-.5)*b;for(const $ of[-a/2,0,a/2]){const f=t(M+S*R+$*m,k+S*m-$*R);p=Math.min(p,f-w*S-.065)}}return{x:M,z:k,top:g,bottom:p,span:b,shear:w*b}}function Gs(u,s,a){const t=u.count,e=new Float64Array(2*t),r=u.isInterleavedBufferAttribute||u.normalized?null:u.array;for(let i=0;i<t;i++){const v=r?r[3*i]:u.getX(i),x=r?r[3*i+1]:u.getY(i),g=r?r[3*i+2]:u.getZ(i),b=1/(s[3]*v+s[7]*x+s[11]*g+s[15]),w=Math.max(0,(s[1]*v+s[5]*x+s[9]*g+s[13])*b-a);e[2*i]=(s[0]*v+s[4]*x+s[8]*g+s[12])*b+w*.733,e[2*i+1]=(s[2]*v+s[6]*x+s[10]*g+s[14])*b-w*.507}return e}function*js(u,s,a){const t=document.createElement("canvas");t.width=2048,t.height=1229;const e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height),e.scale(t.width/(a.maxX-a.minX),t.height/(a.maxZ-a.minZ)),e.translate(-a.minX,-a.minZ),e.fillStyle="#878787";for(const[i,v]of u.entries()){i%120===119&&(yield);const{aGround:x,position:g}=v.geometry.attributes;if(!x)continue;const b=x.getX(0),w=Gs(g,v.matrixWorld.elements,b);e.beginPath();for(let M=0;M<w.length;M+=6){const k=w[M],R=w[M+1],m=w[M+2],p=w[M+3],y=w[M+4],D=w[M+5],S=(m-k)*(D-R)-(y-k)*(p-R);Math.abs(S)<.05||(e.moveTo(k,R),S>0?(e.lineTo(m,p),e.lineTo(y,D)):(e.lineTo(y,D),e.lineTo(m,p)),e.closePath())}e.fill()}e.fillStyle="rgba(13,13,13,.37)";for(const[i,v,x]of s)e.beginPath(),e.ellipse(i+2.64*x,v-1.9*x,2.89*x,1.97*x,-.604,0,Math.PI*2),e.fill();const r=new Ye(t);return r.flipY=!1,ht(r)}function Ts(u){return Promise.all([vt("style/style").catch(()=>null),u?Jt("track").catch(()=>null):null])}async function ka({resources:u,parcels:s,yards:a,east:t,parking:e,covered:r,quays:i,zones:v,groundData:x,terrainMaterials:g,heightAt:b,surfaceAt:w,planted:M,rings:k,paving:R,shrubs:m=[],rebuild:p,buildings:y,bounds:D,shade:S=!0,pause:$=async()=>{}}){const[f,T]=await(u??Ts(p));if(!f?.zones?.length)return null;if(p){f.cars=f.cars.filter(([l,h])=>!Bt(l,h)&&!_e(l,h)&&!ls(l,h)&&!Nt(l,h)&&!Fe(l,h)&&!Oe(l,h)),f.bushes=f.bushes.filter(([l,h])=>!(l>80&&l<90.6&&h>242.6&&h<251.7));for(const[l,h,o,d]of[[-948.56,-109.87,.73,.75],[-947.7,-110.54,.9,1.15],[-946.24,-110.91,1,1.08],[-944.8,-111.56,.97,.81],[-943.18,-112.35,1.08,1.34],[-941.56,-112.73,.86,.97],[-940.2,-112.89,.65,.73],[-945.42,-112.43,.68,.85],[-942.21,-113.12,.62,.84],[-941.32,-105.73,.63,.76],[-944.21,-105.29,.77,.65],[-945.57,-104.68,.72,.68],[-946.65,-103.66,.81,.86],[-938.1,-103.43,.78,.82],[-943.21,-104.95,.7,.84]])f.bushes.push([l,h,o,d]);f.bushes=f.bushes.filter(([l,h,o])=>Math.hypot(l+941.76,h+104.7)>o+1.02);for(const l of f.bushes){const[h,o]=l;Math.hypot(h+943,o+107)<7.75&&(l[3]*=1.39)}f.cars.push(...is,...Xt,...Yt,...Ht);const n=f.rails.flat().filter(([l,h])=>l>-990&&l<-570&&h<-70&&h>-290);f.bushes=f.bushes.filter(([l,h,o])=>l<-980||l>-580||h>-80||h<-280?!0:xt(l,h)||Be(l,h)?!1:!n.some(([d,c])=>(l-d)**2+(h-c)**2<(o+1.1)**2));for(const l of f.bushes)Math.hypot(l[0]-56.59,l[1]-92.06)<.1&&(l[0]-=1.1*.55/2.431,l[1]+=1.1);f.bushes=f.bushes.filter(([l,h])=>!(l>-184&&l<-182&&h>-17&&h<-12))}if(e&&f.cars.push(...e),p&&(f.cars=[...f.cars.filter(([n,l])=>!Ut(n,l)),...Zt]),a){yt(f.cars);for(const[n,l,h]of[[-1134.8,-19.6,.68],[-1136,-19.3,.51],[-1136.9,-18.9,.45],[-1156.4,-11.2,.7],[-1155.3,-11.6,.48],[-1171,-6.3,.58]])f.bushes.push([n,l,h,h*1.28]);for(const[n,l,h,o,d]of[[-1072.45,62.5,1.24,13,[3,7,11]],[-1067.7,109.6,1.24,12,[1,3,7,8]],[-1167,-3,-.366,14,[3,4,5,7,9,10,11]],[-1140,146,1.24,20,[2,5,11,12,14,18]],[-1178,162,1.24,21,[3,6,7,11,15,17,20]]])for(let c=0;c<o;c++){if(d.includes(c))continue;const P=Math.cos(h)*2.61*c,A=Math.sin(h)*2.61*c;f.cars.push([n+P,l+A,-h+(c%3===0?Math.PI:0),c%7===0?2:c%2,(c*5+o)%8])}}if(r&&(f.bushes=f.bushes.filter(([n,l])=>!r(n,l))),t){for(const[n,l]of t.cars.entries())f.cars.push([...l,(n*5+2)%9]);for(const[n,l]of t.gardens.entries())if(n%3===0)f.hedges.push({pts:l,w:.78,h:.82+.37*(n%5)/4});else for(let h=0;h<l.length;h++)f.bushes.push([...l[h],.8+.14*Math.sin(n+h),1.12+.23*Math.cos(n+h)])}s&&(f.bushes=f.bushes.filter(([n,l])=>!s.occupied(n,l)),f.hedges=f.hedges.filter(n=>!n.pts.some(([l,h])=>s.occupied(l,h))));const C=[...R??[],...Kt(f.props)];if(a&&C.push([[-1140,-49],[-1100,-56],[-1099,-35],[-1130,-23]],[[-1299,-56],[-1130,-56],[-1127,-24.6],[-1109,22],[-1084,12.6],[-1101,-34],[-1108,-56],[-1079,-56],[-1031,141],[-966,279],[-998,390],[-1300,392]]),p){if(C.push(bt()),i){const o=new Map,d=(c,P)=>Math.floor(c/5)*1024+Math.floor(P/5);for(const c of i)for(const P of c){const A=d(...P);o.has(A)||o.set(A,[]),o.get(A).push(P)}f.bushes=f.bushes.filter(([c,P,A])=>{if(Math.hypot(c+159.1,P-135.5)<5+A)return!1;for(let _=-1;_<=1;_++)for(let Z=-1;Z<=1;Z++)if(o.get(d(c+5*_,P+5*Z))?.some(([ee,ut])=>(c-ee)**2+(P-ut)**2<(.32+A)**2))return!1;return!0})}f.bushes=f.bushes.filter(([o,d])=>!(o>-243&&o<-231&&d>187&&d<221)&&!(d>=221&&d<229.5&&o>-253&&o<-230.5)&&!(d>133&&d<139&&o>-198&&o<-193)&&!(o>-391&&o<-378&&d>221&&d<231)&&!(o>-149&&o<-126&&d>89&&d<98)).map(o=>{const[d,c,P,A]=o;return d>-101&&d<-75&&c>114&&c<136&&c>53-.8*d?[d-3.22,c-4.24,Math.min(P,.95),Math.min(A,1.56)]:o}),f.bushes=f.bushes.filter(([o,d])=>!(o>-224&&o<-210&&d>128&&d<139));for(const[o,[d,c]]of[[-224,135],[-222.5,134.45],[-221,133.8],[-219.5,133.06],[-218,132.36],[-216.54,131.66],[-215.14,130.84],[-213.88,129.88],[-213.04,128.63],[-212.67,127.16],[-212.67,125.59],[-213,124.08],[-213.42,122.43]].entries())f.bushes.push([d,c,.79+.042*(o%4),.83+.07*(o%3)]);const n=new Set(["-34.72,373.99","-574.83,-287.2","-594.18,-245.31","-576.12,-239.34","-930.47,-84.65","194.75,117.56","196.27,117.76","481.11,62.4","483.03,62.01","480.01,63.69","478.03,63.92","472.1,65.5","473.8,65.4","473.74,67.01","186.96,315.47","187.24,317.54","190.04,324.96","227.75,386.49","227.65,387.94","235,398.03","235.53,400.01","242.59,416.04"]);f.bushes=f.bushes.filter(([o,d,c])=>!St(o,d,c)&&Math.hypot(o+363.3,d+167.17)>10.5&&!_e(o,d)&&!(o>132&&o<146&&d>47&&d<55)&&Math.hypot(o-627.54,d+32.78)>1.71+c&&!n.has(o+","+d)&&!Mt(o,d,c,!0)&&!Fe(o,d)&&!Oe(o,d));const l=f.hedges.find(o=>o.pts[0]?.[0]===625.51&&o.pts[0][1]===-52.43);l&&(l.pts=l.pts.slice(0,8).map(([,o])=>[626.36,o]));const h=new Map([[626.56,[627.43,-57.08]],[627.99,[628.92,-55.87]],[626.64,[627.51,-56.02]],[626.62,[627.48,-54.74]],[641.72,[641.38,-57.09]],[641.9,[641.43,-55.91]],[641.59,[640.88,-50.32]],[641.88,[641.11,-48.89]],[640.48,[640.07,-47.72]],[640.19,[638.86,-46.25]]]);for(const o of f.bushes)o[1]<-45&&o[1]>-58&&h.has(o[0])&&([o[0],o[1]]=h.get(o[0])),o[0]===648&&o[1]===-20.02&&o.splice(0,2,652.71,-21.49),o[0]===652.52&&o[1]===-14.25&&o.splice(0,2,653.28,-16.71);f.hedges=kt(f.hedges);for(const[o,d,c]of[[-83,4.5,1.19],[-78.5,6.5,1.46],[-72,3.6,1.1],[-68.4,7.7,1.55],[-60.7,3.6,1.33]]){const P=Math.ceil(d),A=Array.from({length:P+1},(_,Z)=>We(o+Z*d/P,2.49));f.hedges.push({pts:A,w:.94,h:c})}for(const[o,d,c,P]of[[-56.66,2.18,.62,1.04],[-55.96,2.18,.58,.93],[-55.07,2.18,.72,1.17],[-54.16,2.18,.57,.78],[-53.04,.46,.49,.86],[-53.1,-.38,.61,1.17],[-52.97,-1.14,.55,.89],[-52.84,-1.88,.43,.77],[-47.16,-16.49,.52,.72],[-47.11,-15.75,.56,.91],[-47.28,-14.93,.43,.78],[-47.14,-14.23,.58,1.02]])f.bushes.push([...We(o,d),c,P]);for(const o of Qt){const d=[o[0]];for(let c=1;c<o.length;c++){const[P,A]=o[c-1],[_,Z]=o[c],B=Math.ceil(Math.hypot(_-P,Z-A)/1.3);for(let ee=1;ee<=B;ee++)d.push([P+(_-P)*ee/B,A+(Z-A)*ee/B])}f.hedges.push({pts:d,w:.81,h:1.29})}for(const[o,d,c,P,A]of[...Ct,...$t]){const _=w(o,d);f.bushes.push([o,d,c,P,A,o>0?Xe(o,d,_,w):_])}}f.bushes.push(...m);const G=k&&hs(k,M,f.cars,f.hedges,f.bushes),E=new Set([...f.zones,...f.extensions??[]].map(n=>`${n.i},${n.j}`)),O=new ms(new Uint8Array([0,0,0,255]),1,1);O.needsUpdate=!0;for(const n of v){const l=(h,o)=>t&&(n.i+h===10||n.j+o===6||n.j+o<0)||E.has(`${n.i+h},${n.j+o}`)?0:1;n.mesh.material.userData.st={uVerge:{value:O},uDetail:{value:k?0:1},uContact:{value:O},uStSurf:{value:O},uStPaint:{value:O},uStOn:{value:0},uNear18:{value:1},uStZone:{value:new Le(n.x0,n.z0,n.x1-n.x0,n.z1-n.z0)},uStFade:{value:new Le(l(-1,0),l(1,0),l(0,-1),l(0,1))}}}const F=v.filter(n=>E.has(`${n.i},${n.j}`)),z=new Map(F.map(n=>[n.i+","+n.j,n]));function W(n,l,h){const o=Math.floor((n-v[0].x0)/200),d=Math.floor((l-v[0].z0)/200);return z.get(o+","+d)?.street?.at(n,l,h)??h}function V(n,l,h){const{ground:o,ink:d}=as(l,h);n.materials16=new Uint8Array(400*400);for(let c=0;c<n.materials16.length;c++)n.materials16[c]=os(o,d,4*c,!1)}function j(n,l){const h=Math.floor((n-v[0].x0)/200),o=Math.floor((l-v[0].z0)/200),d=z.get(h+","+o);if(!d?.masks)return null;if(d.materials16||V(d,...d.masks),p){const c=_t(n,l)??Be(n,l);if(c)return d.street?.footSurface(n,l)??c}return es(d,n,l)}const I=()=>F.filter(n=>n.street).map(n=>[n.i,n.j]),U=await gt("loin",()=>new vs().loadAsync(Ge("/jeu/data/style/loin.webp")));Object.assign(U,{colorSpace:gs,anisotropy:8});for(const n of F){const l=U.clone();l.repeat.set(1/10,1/6),l.offset.set(n.i/10,1-(n.j+1)/6),n.base=l,n.styled=!0}const ae=new ws().setOptions({premultiplyAlpha:"none",imageOrientation:"none"}),X=n=>new Promise((l,h)=>ae.load(Ge(n),o=>{const d=new Ms(o);Object.assign(d,{colorSpace:Ve,flipY:!1,anisotropy:8,needsUpdate:!0}),l(mt(d))},void 0,h)),fe=Vt(x);let K=0;function ue(n,l,h,o){const d=[];for(const c of n){if(!c.styled)continue;const P=c.mesh.material.userData.st;c.priority<l&&!c.masks&&!c.maskLoading&&!c.maskFailed&&K<2?(K++,c.maskLoading=Promise.all([X(`/jeu/data/style/z_${c.i}_${c.j}_surf.webp`),X(`/jeu/data/style/z_${c.i}_${c.j}_paint.webp`),p?fe(c).catch(A=>(console.warn("Voirie de secours",A),null)):null,p?X(c.i===8&&c.j===2?"/jeu/data/roads/edge_8_2_links14.webp":`/jeu/data/roads/edge_${c.i}_${c.j}.webp`).catch(()=>null):null]).then(async([A,_,Z,B])=>{Z&&(c.street=ts(c,Z,w,oe),p&&(c.meadow=ss(c,A,_,w,C,s))),await je(),dt&&(Te(A,Ze),Te(_,Ze),c.materials16||V(c,A,_),ze(A),ze(_),await je()),c.street&&Q.add(c.street.group),c.meadow&&Q.add(c.meadow.group),c.masks=[A,_],B&&(P.uVerge.value=B,c.masks.push(B)),G&&(P.uContact.value=G(c),c.masks.push(P.uContact.value)),P.uStSurf.value=A,P.uStPaint.value=_,P.uStOn.value=c.street?2:1},()=>{c.maskFailed=!0}).finally(()=>{K--,c.maskLoading=null}),d.push(c.maskLoading)):c.distance>h&&c.masks&&(c.meadow?.dispose(),c.meadow=null,c.materials16=null,c.street?.dispose(),c.street=null,P.uStOn.value=0,k&&(P.uDetail.value=0),P.uVerge.value=P.uContact.value=P.uStSurf.value=P.uStPaint.value=O,c.masks.forEach(A=>{A.image.close?.(),A.dispose()}),c.masks=null)}return d}const pe=(n,l,h)=>F.some(o=>ds(o,n,l)<h&&!o.masks&&!o.maskFailed),Pe=Ue(Xs());Pe.colorSpace=Ve;const ve={};for(const[n,l]of[["uStAsph",Bs],["uStSide",Ns],["uStGrass",Ys],["uStGravel",Hs],["uStGround",Ks]])await $(),ve[n]=Ue(l());ve.uStMottle=Pe;const ot=g[0].onBeforeCompile,oe=Object.fromEntries(Object.entries(ve).map(([n,l])=>[n,{value:l}]));a&&(oe.uYards={value:a}),p&&(oe.uValley={value:S?await pt(js(y,M,D),$):O});const nt=function(n,l){ot.call(this,n,l),ns(n),Object.assign(n.uniforms,oe,this.userData.st,cs,{amber:ps,dusk:us}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStPos;
varying float vStUp;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vStPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vStUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
        ${rs}
        varying vec3 vStPos;
        varying float vStUp;
        ${p?"uniform sampler2D uValley;":""}
        uniform float amber,dusk;
        ${a?"uniform sampler2D uYards;":""}
        ${fs}
        uniform sampler2D uContact, uStSurf, uStPaint, uStAsph, uStSide, uStGrass, uStGravel, uStGround, uStMottle;
        uniform vec4 uStZone, uStFade;
        uniform float uStOn, uDetail, uNear18;
        // the masks hold 10 cm coverages: up close, a sharp edge at their half-way line (smoothed over one screen
        // pixel) instead of a 10 cm blur; far away, where a pixel covers a texel or more, the coverage itself
        // Bandes mesurées dans la zone du temple, tamponnées en coordonnées métriques.
        float zebra(vec2 p, vec2 axis, float halfWidth) {
          float u=abs(dot(p,axis)), v=dot(p,vec2(-axis.y,axis.x));
          float edge=max(u-1.59,max(abs(v)-halfWidth,abs(fract(v+.5)-.5)-.242));
          float aa=max(.001,.55*fwidth(edge));
          return 1.-smoothstep(-aa,aa,edge);
        }
        ${Ds}float stEdge(float v, float t, float far) {
          float w = max(fwidth(v) * 0.75, 0.002);
          return mix(smoothstep(t - w, t + w, v), v, far);
        }
        // the surface that wins at each point (asphalt, sidewalk, grass, the rest), sharp at every distance:
        // its shapes are large, and every edge is a smooth 15 cm slope in the mask
        vec4 stPick(vec4 W) {
          vec4 o = vec4(max(max(W.y, W.z), W.w), max(max(W.x, W.z), W.w), max(max(W.x, W.y), W.w), max(max(W.x, W.y), W.z));
          vec4 d = 0.5 + 0.5 * (W - o);
          vec4 w = max(fwidth(d) * 0.75, vec4(0.002));
          vec4 a = smoothstep(0.5 - w, 0.5 + w, d);
          return a / max(dot(a, vec4(1.0)), 1e-3);
        }
        ${p?At:""}`).replace("#include <map_fragment>",`#include <map_fragment>
        ${wt}
        float stWater = 0.0;
        ${p?`{
          // Le vert uni de l'image lointaine prend la teinte et la saison de l'herbe de près ; un talus y reste plus sombre.
          float lawn20=smoothstep(.05,.15,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
          diffuseColor.rgb=mix(diffuseColor.rgb,seasonalTurf(turfFar20(vStPos.xz)*clamp(diffuseColor.g/.407,.6,1.1),
            smoothstep(.44,.94,vStUp))*diffuse,lawn20);
        }`:""}
        // Au-delà du fondu, une zone entière montre son image lointaine : sauter tout le détail.
        if (uStOn > 0.5 && uNear18 > 0.5) {
          vec2 suv = (vStPos.xz - uStZone.xy) / uStZone.zw;
          vec4 s4 = texture2D(uStSurf, suv);
          vec3 s = s4.rgb;
          float water = 1.0 - s4.a;
          vec3 p = texture2D(uStPaint, suv).rgb;
          vec2 wp = vStPos.xz;
          if(wp.y>562. && wp.y<678.7 && abs(wp.x-466.1+.365*(wp.y-678.))<3.4){
            s.b=max(s.b,s.g);s.g=0.;
          }
          ${p?jt+Rs:""}
          // Parc du giratoire. L'herbe rejoint le dos du trottoir sans
          // effacer les allées claires qui traversent la pelouse.
          if(uStOn>1.5 && wp.x> -944. && wp.x< -920. && wp.y> -150. && wp.y< -120.){
            if((wp.y< -134. && wp.x> -943.3) ||
               (wp.x> -935.5 && wp.y> -126.2 && wp.y< -120.1)){
              s.b+=s.r;s.r=0.;
            }
          }
          // Le tablier du Cotterd est sec, y compris sur les îlots.
          if(wp.x> -843.8 && wp.x< -829. && wp.y>466. && wp.y<479. && water>0.){
            s.g+=water;water=0.;
          }
          // The Servanne channel has a separate water mesh, including under the roads.
          // Keep swimming pools (white paint) and distant standing water unchanged.
          if(water>.0 && p.r<.45 && ((wp.x>122. && wp.y>216. && abs(wp.x-wp.y+92.)<113.) ||
              (wp.x< -839. && wp.y>460. && abs(wp.y+.37*wp.x-162.)<37.))){
            s.b=max(s.b,water);water=0.;
          }
          if(uStOn>1.5 && wp.x> -316. && wp.x< -249. && wp.y> -110. && wp.y< -70.8 &&
             wp.x> -311.1-.385*(wp.y+102.) && abs(wp.y+90.-.412*(wp.x+290.))<11.1){
            p.rg=vec2(0.);s.r+=s.g;s.g=0.;
          }
          if(wp.x> -273. && wp.x< -228. && wp.y>129. && wp.y<169.){
            vec2 lot=mat2(.95055,.31056,-.31056,.95055)*(wp-vec2(-252.97,136.16));
            if(lot.x> -17.9&&lot.x<15.9&&lot.y>-.55&&lot.y<26.8){
              p.rg=vec2(0.);
              if(lot.x> -17.1&&lot.x<15.2&&lot.y<22.8 || lot.x> -8.25&&lot.x<7.6&&lot.y<26.1)s=vec3(1.,0.,0.);
            }
          }
          // The asphalt ends before the garden. Continue the existing gravel
          // path up to the courtyard and infill the round paved centre.
          if(wp.x> -216. && wp.x< -188. && wp.y>105. && wp.y<136.){
            vec2 g=wp-vec2(-196.88,122.9);
            if(length(g)<3.52 || (wp.y<130.87+.315*(wp.x+208.) && wp.x< -201. && wp.x> -213.3+.23*(wp.y-115.))){
              s.r=0.;p.b=0.;
            }
            if(length(g)<3.52)s=vec3(0.);
          }
          // Ausset uses surveyed vector stripes, including at the tile seam.
          if(uStOn>1.5 && wp.x>39.1 && wp.x<108.2 && wp.y>94.1 && wp.y<183.5 &&
             (wp.y>133.1 || wp.x>78.85) && (wp.y<168.9 || wp.x<99.25))p.rg=vec2(0.);
          float far = smoothstep(0.06, 0.16, min(length(dFdx(wp)), length(dFdy(wp))));   // metres per pixel
          float wet = stEdge(water, 0.5, 0.0);
          vec4 a = stPick(vec4(s, clamp(1.0 - s.r - s.g - s.b - water, 0.0, 1.0))) * (1.0 - wet);
          float grav = stEdge(p.b, 0.5, 0.0), white = stEdge(p.r, 0.45, far), yellow = stEdge(p.g, 0.45, far);
          // les parkings de la route de Massongex 4 ont des cases jaunes (src/parking20.js)
          float bays=0.;${p?qt:""}
          // thin bands read off those slopes, faded out where a pixel is wider than they are:
          // a 17 cm granite curb where a sidewalk meets the road, a darker rim along the edges of the grass
          float curb = stEdge(s.r, 0.12, 0.0) * (1.0 - far), rim = stEdge(1.0 - s.b, 0.12, 0.0) * (1.0 - far);
          // The slope reclassified as meadow is continuous across the
          // old asphalt mask, including its edge tint.
          float hill=smoothstep(12.,19.,vStPos.y)*(1.-smoothstep(-212.,-180.,wp.y));
          if(uStOn>1.5)rim*=1.-hill;
          if (distance(wp,vec2(-180.,-52.))<18.) {
            float z1=zebra(wp-vec2(-169.705,-56.29),vec2(.972,.235),3.32);
            float z2=zebra(wp-vec2(-180.26,-47.85),vec2(.018,.99984),2.32);
            float z3=zebra(wp-vec2(-187.42,-46.55),vec2(.453,.8915),2.32);
            yellow=max(z1,max(z2,z3));
          }
          float patches = texture2D(uStGround, wp / 53.0).r * 2.0 - 0.9;  // large faint patches: no visible tiling
          vec3 asph = texture2D(uStAsph, wp / 4.0).rgb * (1.0 + 0.14 * patches);
          asph *= vec3(1.46,1.48,1.51)*(1.-.25*smoothstep(.02,.45,s.g));
          vec3 side = mix(texture2D(uStSide, wp / 3.0).rgb * (1.0 + 0.04 * patches), vec3(0.54, 0.52, 0.47), curb);
          // grass: large soft patches, yellower or deeper green, darker on the banks and along its edges
          float m = clamp((texture2D(uStMottle, wp / 67.0).r * 0.65 + texture2D(uStMottle, wp / 23.0 + 0.41).r * 0.35 - 0.5) * 5.0, -1.0, 1.0);
          vec3 grass = texture2D(uStGrass, wp / 3.0).rgb * (1.0 + m * vec3(0.14, 0.08, -0.1));
          grass *= mix(vec3(1.0), vec3(0.8, 0.85, 0.82), 1.0 - smoothstep(0.9, 0.985, vStUp));
          grass *= mix(vec3(1.0), vec3(0.8, 0.85, 0.8), rim);
          ${p?"grass=turf20(wp,vStPos,vStUp,m,patches,rim,hill);":""}
          vec3 gravel = texture2D(uStGravel, wp / 2.5).rgb;
          vec3 ground = texture2D(uStGround, wp / 6.0).rgb * (1.0 + 0.05 * patches);
          // water: blue-green, lighter where it is shallow along the banks, and glossy (see roughnessmap_fragment);
          // white paint on water is a pool: turquoise, in its white rim
          vec3 wat = mix(vec3(0.16, 0.32, 0.33), vec3(0.07, 0.19, 0.24), smoothstep(0.55, 0.98, water)) * (1.0 + 0.06 * m);
          wat = mix(wat, vec3(0.1, 0.45, 0.55), white);
          // On the wooded hillside a grey canopy or retaining bank can be
          // classified as asphalt. The mesh provides the true road edge.
          if(uStOn>1.5) {
            // Une vraie cour en pente reste en goudron (jusqu'à 39 %), sauf le
            // talus de jardin gris vers (272,12), qui se fond dans l'herbe.
            float yard19=smoothstep(18.,22.,distance(wp,vec2(272.,12.)));
            float bank=1.-smoothstep(mix(.89,.86,yard19),mix(.975,.93,yard19),vStUp);
            asph=mix(asph,grass,max(bank,hill)*(1.-smoothstep(.06,.25,white+yellow)));
          }
          // Servanne synthetic turf, measured along the two goal centres.
          // Reuse the existing grass sample across all four tiles, before paint and snow.
          if(wp.x>62. && wp.x<109. && wp.y>260. && wp.y<313.) {
            vec2 q=wp-vec2(85.19,286.22);
            vec2 axis=normalize(vec2(20.22,32.6));
            float along=dot(q,axis), across=dot(q,vec2(-axis.y,axis.x));
            float edge=max(abs(along)-22.38,abs(across)-12.45);
            float stripe=smoothstep(.235,.265,abs(fract(along/7.676+.25)-.5));
            vec3 cut=mix(vec3(.115,.277,.079),grass*vec3(.66,.96,.79),.36);
            grass=mix(grass,cut*(.935+.13*stripe),1.-smoothstep(-.32,.02,edge));
          }
          grass=seasonalTurf(grass,smoothstep(.44,.94,vStUp));
          vec3 col = mix(ground, gravel, grav) * a.w + asph * a.x + side * a.y + grass * a.z + wat * wet;
          // yellow off the asphalt and the sidewalks is a sports surface: blue or red tartan on bare ground (with or
          // without the gravel bit), beach-volley sand or pale green tartan on grass (with or without it)
          float onGround = a.z + a.w, sport = smoothstep(0.4, 0.6, p.g) * onGround;
          // (the sand golden, warmer than the bleached photo, with the bare ground's grain and stains)
          vec3 court = mix(mix(vec3(0.37, 0.16, 0.10), vec3(0.15, 0.21, 0.46), grav),
                           mix(vec3(0.235, 0.3, 0.27), vec3(0.57, 0.41, 0.18) * ground / vec3(0.469, 0.436, 0.374), grav),
                           a.z / max(onGround, 1e-3));
          col = mix(col, court * (1.0 + 0.04 * patches), sport);
          col = mix(col, vec3(0.88, 0.88, 0.86), white * (1.0 - wet) * (1.0 - 0.55 * grav * a.w * (1.0 - sport)));   // sleepers fainter on the ballast
          // Only the vector paint belongs on a rebuilt street. Keep the
          // separate sport mask, the pools and the fallback for unmeshed tiles.
          if(uStOn>1.5)yellow=bays;
          col = mix(col, vec3(1.,.635,.054)*(0.96+.18*patches), yellow * 0.96 * (1.0 - onGround));
          ${p?Gt:""}
          vec2 e0 = suv * uStZone.zw, e1 = (1.0 - suv) * uStZone.zw;
          float fade = min(min(mix(1.0, smoothstep(0.0, 12.0, e0.x), uStFade.x), mix(1.0, smoothstep(0.0, 12.0, e1.x), uStFade.y)),
                           min(mix(1.0, smoothstep(0.0, 12.0, e0.y), uStFade.z), mix(1.0, smoothstep(0.0, 12.0, e1.y), uStFade.w)));
          ${k?`fade*=uDetail*(1.-smoothstep(${Ee.ground[0]}.0,${Ee.ground[1]}.0,distance(cameraPosition.xz,wp)));`:""}
          diffuseColor.rgb = mix(diffuseColor.rgb, col * diffuse, fade);
          ${G?"vec2 pool=texture2D(uContact,suv).rg; diffuseColor.rgb *= mix(1.,pool.r,fade); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.34,.673,.198)*(pool.x-pool.y)*(.41*amber+dusk)*fade*1.68;":""}
          stWater = wet * fade;
        }
        diffuseColor.rgb*=1.07-.204*lightThroughClouds(vStPos.xz)*(1.-dusk);
        ${p?`
        ${a?`
        vec2 depot=vStPos.xz;
        if(depot.x < -945. && depot.y > -450. && depot.y < 690.) {
          float limit=min(-947.,(depot.y<3. ? -1124.+(depot.y-3.)*.34 :
            (depot.y<128. ? -1124.+.472*(depot.y-3.) : -1065.+(depot.y-128.)*.54)));
          limit=mix(limit,min(-956.,-1084.+.349*depot.y),smoothstep(-46.,-21.,depot.y));
          float weight=(1.-smoothstep(limit-6.,limit,depot.x))*smoothstep(-450.,-419.,depot.y)
             *(1.-smoothstep(384.,423.,depot.y)+smoothstep(549.,581.,depot.y));
          if(depot.y>540.)weight*=1.-smoothstep(-982.-(depot.y-612.)*.24,-975.-(depot.y-612.)*.24,depot.x);
          vec2 coords=(vec2(1600.,530.)+depot.yx+vec2(450.,1300.))/vec2(3000.,1548.);
          vec3 yard=texture2D(uYards,coords).rgb;
          float veget=smoothstep(.023,.077,yard.g-yard.r);
          float grit=texture2D(uStMottle,depot/2.).r;
          vec3 slab=vec3(.25,.245,.24)*(.83+.32*grit);
          vec2 axis=depot-vec2(-1119.,-26.);
          vec2 lot=vec2(dot(axis,vec2(.934,-.357)),dot(axis,vec2(.357,.934)));
          // Limites du pré entre la route et le dépôt, puis joints des dalles.
          float field=max(max(-lot.x-9.,lot.x-19.8),max(-lot.y-2.7,lot.y-49.6));
          veget=mix(1.-smoothstep(-.09,.11,field+.07*(grit-.5)),veget,smoothstep(1.6,5.,field));
          vec2 seam=abs(fract(lot/5.8+.5)-.5);
          float joint=1.-smoothstep(.001,.004+fwidth(depot.x)*.12,min(seam.x,seam.y));
          slab*=1.-joint*.27*(1.-smoothstep(8.,36.,distance(cameraPosition.xz,depot)));
          if(field<1.6)slab*=1.-.17*(1.-smoothstep(.0,.24,abs(field)));
          vec3 blades=texture2D(uStGrass,depot/2.6).rgb;
          vec3 pasture=blades*(.78+.44*texture2D(uStMottle,depot/12.).r);
          yard=mix(mix(slab,yard,.35),mix(yard,pasture,.87),veget);
          yard*=.89+.22*grit;
          diffuseColor.rgb=mix(diffuseColor.rgb,seasonalTurf(yard,veget)*diffuse,weight);
        }
        `:""}
        #if NUM_DIR_LIGHT_SHADOWS < 2
          float contact=texture2D(uValley,(vStPos.xz+vec2(1300.,510.))/vec2(2000.,1200.)).r;
          diffuseColor.rgb *= 1.-(1.-contact)*smoothstep(34.,61.,distance(cameraPosition.xz,vStPos.xz))*vec3(1.,.91,.69);
        #endif
        `:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.35, stWater);`)};for(const n of g)n.onBeforeCompile=nt,n.needsUpdate=!0;const Q=new te,De=!p&&qe(f.curbs,.18,.12,w);De&&Q.add(ie(new de(De,new me({color:11842219,roughness:.85}))));let J=T?.length===f.rails.reduce((n,l)=>n+l.length,0)?T:null;if(p){let n=0;const l=[];f.rails=f.rails.filter(h=>{const o=!Pt(h[Math.floor(h.length*.5)]);return o&&J&&l.push(...J.slice(n,n+h.length)),n+=h.length,o}),J&&(J=l)}function Re(n,l,h,o){const d=qe(f.rails,n,l,w,128),c=new me(h);for(const P of d){const A=ie(new de(P,c),!1);A.name="Rail",A.userData.detailRange=o,Q.add(A)}}J&&Re(.132,.012,{color:3159099},195),Re(.07,J??.12,{color:10988465,roughness:.4,metalness:.35},298);const Ae=k?4:1,rt=(v[0].x1-v[0].x0)/Ae,lt=(v[0].z1-v[0].z0)/Ae,xe=(n,l)=>`${Math.floor((n-v[0].x0)/rt)},${Math.floor((l-v[0].z0)/lt)}`,ye=p?w:b;await $();const it=zs(f.cars,ye,xe,p);await $();const ct=Os(f.bushes,ye,xe,!!k);await $(),Q.add(it,ct,Ws(f.hedges,ye,xe),_s(p?[...f.props,...Rt(),...Dt]:f.props??[],b),qs(f.pumptracks??[],b));function*ft(n,l,h){for(const o of F)o.meadow&&(yield*o.meadow.prepare(n,l,h))}return{group:Q,shared:oe,bushes:f.bushes,cars:f.cars,update:ue,missing:pe,walkAt:W,footSurface:j,streetInfo:I,prepare:ft,flowers(n,l,h){for(const o of F)o.street?.update(n,l,h),o.meadow?.update(n,l)}}}function ie(u,s=!0){return u.castShadow=s,u.receiveShadow=!0,u}function ge(u,s,a,t){const e=[],r=new Map;for(let g=0;g<u;g++)e.push(s(g)),r.set(e[g],(r.get(e[g])??0)+1);const i=new Map([...r].map(([g,b])=>[g,a(b)])),v=new Map;e.forEach((g,b)=>{const w=v.get(g)??0;v.set(g,w+1),t(i.get(g),w,b)});const x=new te;for(const g of i.values())g.forEach(b=>x.add(ie(b)));return x}function zs(u,s,a,t){const e=new te;e.name="Véhicules";const r=Et(t),i=new Map,v=Tt(),x=zt(),g=u.map(C=>({car:C,...Ft(C)})),b=[...g].sort((C,G)=>C.score-G.score),w=new Set(b.slice(0,Math.round(u.length*.08)).map(C=>C.car)),M=new Map,k=new Map,R=new Map;for(const[C,{car:G,type:E,score:O}]of b.entries()){M.set(G,1e4+(C*7919+3157)%9e4);const F=R.get(E)??((O>>>12)+G[4])%be.length;k.set(G,be[F]),R.set(E,(F+7)%be.length)}for(const{car:C,type:G}of g)i.has(G)||i.set(G,[]),i.get(G).push(C);const m=Ot(),p=Wt(),y=new Me,D=new we,S=new L,$=new L(1,1,1),f=new L(0,1,0),T=new ke;return i.forEach((C,G)=>{const E=r(G),O=C[0][3],F=[];e.add(ge(C.length,z=>t?0:a(C[z][0],C[z][1]),z=>{const W=[new H(E.body,m,z),new H(E.parts,p,z)];if(t){const V=new H(E.far,x,z);for(const j of W)j.userData.maxCarDistance=65;V.userData.minCarDistance=65,W.push(V)}return W},([z,W,V],j,I)=>{const[U,ae,X]=C[I];let fe=s(U,ae);if(D.setFromAxisAngle(f,X),t){const K=It(U,ae,X,O,s),{pitch:ue,roll:pe}=K;Math.abs(ue)<.28&&Math.abs(pe)<.22&&(fe=K.y,D.setFromEuler(new Cs(-ue,X,pe,"YXZ")))}y.compose(S.set(U,fe,ae),D,$),F[I]={matrix:y.clone(),number:M.get(C[I])},z.setMatrixAt(j,y),W.setMatrixAt(j,y),z.setColorAt(j,T.set(k.get(C[I]))),V&&(V.setMatrixAt(j,y),V.setColorAt(j,T))}));for(const z of[!1,!0]){const W=F.filter((j,I)=>w.has(C[I])===z);if(!W.length)continue;const V=ge(W.length,j=>t?0:a(W[j].matrix.elements[12],W[j].matrix.elements[14]),j=>[new H(r(G,z).trim,v,j)],([j],I,U)=>{j.setMatrixAt(I,W[U].matrix),j.setColorAt(I,Lt(W[U].number,T))});for(const j of V.children)j.castShadow=!1,j.userData.detailRange=65,j.userData.canton=z?"VS":"VD",j.userData.model=G;e.add(V)}}),t&&e.traverse(C=>{C.isInstancedMesh&&(C.userData.staticInstances=!0,C.userData.detailRange??=250)}),e}const Ne=[5140546,7374658,4217145,7702863,8160326,5599815],Fs=[4746297,9019980,5468994,6521410,5208417];function Os(u,s,a,t){const e=$s(),r=He(),i=new Me,v=new we,x=new L,g=new L,b=new L(0,1,0),w=new ke,M=N(5),k=u.slice(),R=N(417);for(const[p,y,D,S,$,f]of u){if($==null||D<.43)continue;const T=R()*Math.PI*2;for(let C=0;C<2;C++){const G=T+C*2.55,E=D*(.42+.12*R()),O=p+Math.cos(G)*E,F=y+Math.sin(G)*E,z=s(O,F),W=p>0?Xe(O,F,z,s):z;Math.abs(W-f)>.32||k.push([O,F,D*(.44+.12*R()),S*(C?.45+.3*R():.73+.29*R()),$,W,!0])}}const m=ge(k.length,p=>t?0:a(k[p][0],k[p][1]),p=>[new H(e,r,p)],([p],y,D)=>{const[S,$,f,T,C,G,E]=k[D],O=C==null?Math.max(T/2,.45):T*.61;g.set(f*(.79+.36*M()),O*(.85+.19*Math.sin(S*26)),f*(.75+.36*M())),C!=null&&!E&&f>=.43&&(g.x*=.76,g.z*=.82);const F=G??s(S,$);g.y*=1.08,i.compose(x.set(S,F+g.y*.65,$),v.setFromAxisAngle(b,M()*Math.PI),g),p.setMatrixAt(y,i),C==null?p.setColorAt(y,w.set(Ne[Math.floor(M()*Ne.length)])):p.setColorAt(y,w.setHex(Fs[C]).multiplyScalar(.84+.32*M()))});if(m.name="Buissons",t){const p=[];for(let S=0;S<29;S++){const $=2.4*S,f=S/20-.44,T=1.11*Math.sqrt(1-f*f),C=1.03+.36*Math.sin(S*7),G=new xs(C,C);G.rotateX(-f*1.36).rotateY(Math.PI/2-$).translate(T*Math.cos($),f,T*Math.sin($)),p.push(G)}const y=le(p),D=new ys({map:Ps(),color:16777215,alphaTest:.42,side:Ce,alphaToCoverage:!0});for(const S of[...m.children]){const $=new H(y,D,S.count);$.instanceMatrix=S.instanceMatrix,$.instanceColor=S.instanceColor,$.userData.detailRange=51,$.userData.staticInstances=S.userData.staticInstances=!0,S.userData.detailRange=230,$.receiveShadow=!0,m.add($)}}return m}function Ws(u,s,a){const t=new Y(1,1,1,4,4,2),e=t.attributes.position;for(let m=0;m<e.count;m++){const p=e.getX(m),y=e.getY(m),D=e.getZ(m),S=Math.sin(14*p+3*y+9*D),$=Math.abs(p)>.4,f=y>.4,T=$?f?.388:.5:.34,C=f?$?.412:.49:y>.15?.354:y;y>-.4&&e.setXYZ(m,Math.sign(p)*T+.016*S,C+.012*S,D*(1+.018*S))}t.translate(0,.5,0),t.computeVertexNormals();const r=[];for(const m of u)for(let p=1;p<m.pts.length;p++)r.push([m.pts[p-1],m.pts[p],m]);const i=[];for(let m=0;m<e.count;m++){const p=e.getY(m),y=e.getX(m),D=e.getZ(m),S=.49+.58*Math.sqrt(Math.max(0,p))+.05*Math.cos(y*13+D*4);i.push(S,S,S*.97)}t.setAttribute("color",new se(i,3));const v=He(),x=new ke,g=new Me,b=new we,w=new L,M=new L,k=new L(0,1,0),R=m=>[(r[m][0][0]+r[m][1][0])/2,(r[m][0][1]+r[m][1][1])/2];return ge(r.length,m=>a(...R(m)),m=>[new H(t,v,m)],([m],p,y)=>{const[D,S,$]=r[y],{x:f,z:T,bottom:C,top:G,span:E,shear:O}=As(D,S,$.w,s);g.compose(w.set(f,C,T),b.setFromAxisAngle(k,Math.atan2(S[0]-D[0],S[1]-D[1])),M.set($.w,$.h+G-C,E)),g.elements[9]=O,m.setMatrixAt(p,g);const[F,z]=$.pts[0],W=Math.abs(Math.floor(F*41+z*19))%5;x.set([5534784,4547128,5993785,5073205,4549698][W]),m.setColorAt(p,x.multiplyScalar(1+.067*Math.sin(f*1.6+T*.67)))})}function _s(u,s){const a=new te;if(!u.length)return a;const t=(b,w)=>new me({color:b,roughness:.5,...w}),e=t(15987696,{roughness:.4}),r=t(9080983,{metalness:.15}),i=t(14966812),v=t(13182508),x=t(16053490,{alphaMap:Es(),transparent:!0,depthWrite:!1,side:Ce,forceSinglePass:!0,roughness:.9}),g={but:[[Vs(),e],[Is(),x]],panier:Zs({white:e,grey:r,orange:i,red:v,net:x})};for(const[b,w,M,k,R]of u){const m=new te;for(const[p,y]of g[b])m.add(ie(new de(p,y),y!==x));m.position.set(w,s(w,M),M),m.rotation.y=k,R&&(m.scale.set(...R),m.rotation.order="YXZ",m.rotation.z=Math.atan((s(w+Math.cos(k),M-Math.sin(k))-s(w-Math.cos(k),M+Math.sin(k)))*.5)),a.add(m)}return a}function Es(){const s=document.createElement("canvas");s.width=s.height=64;const a=s.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,64,64),a.fillStyle="#fff",a.fillRect(64/2-4,0,8,64),a.fillRect(0,64/2-4,64,8);const t=new Ye(s);return Object.assign(t,{wrapS:Ie,wrapT:Ie,anisotropy:8}),t}function q(u,s,a,t=12){const e=new L(...u),r=new L(...s),i=new he(a,a,e.distanceTo(r),t);return i.applyQuaternion(new we().setFromUnitVectors(new L(0,1,0),r.clone().sub(e).normalize())),i.translate((e.x+r.x)/2,(e.y+r.y)/2,(e.z+r.z)/2)}const Se=(u,s)=>new ks(s,12,8).translate(...u);function Ls(u,s=.12){const a=[],t=[];for(const r of u){const i=r.map(g=>new L(...g)),v=i[1].clone().sub(i[0]).normalize(),x=i[1].clone().sub(i[0]).cross(i[2].clone().sub(i[0])).cross(v).normalize();for(let g=1;g<i.length-1;g++)for(const b of[i[0],i[g],i[g+1]]){const w=b.clone().sub(i[0]);a.push(b.x,b.y,b.z),t.push(w.dot(v)/s,w.dot(x)/s)}}const e=new $e;return e.setAttribute("position",new se(a,3)),e.setAttribute("uv",new se(t,2)),e.computeVertexNormals(),e}const st={w:2.25,h:2.25,r:.045};function Vs(){const{w:u,h:s,r:a}=st,t=a*.7,e=.03,r=[q([-u,s,0],[u,s,0],a),q([-u,s,-.8],[u,s,-.8],t),q([-u,e,-1.7],[u,e,-1.7],e)];for(const i of[-u,u])r.push(q([i,-.1,0],[i,s,0],a),Se([i,s,0],a),q([i,s,0],[i,s,-.8],t),Se([i,s,-.8],t),q([i,s,-.8],[i,e,-1.7],t),Se([i,e,-1.7],e+.005),q([i,e,0],[i,e,-1.7],e));return le(r)}function Is(){const{w:u,h:s}=st;return Ls([[[-u,s,0],[u,s,0],[u,s,-.8],[-u,s,-.8]],[[-u,s,-.8],[u,s,-.8],[u,0,-1.7],[-u,0,-1.7]],...[-u,u].map(a=>[[a,0,0],[a,s,0],[a,s,-.8],[a,0,-1.7]])])}const at={board:.9,low:2.9,w:1.8,h:1.05,rim:3.05,ring:.225};function Zs({white:u,grey:s,orange:a,red:t,net:e}){const{board:r,low:i,w:v,h:x,rim:g,ring:b}=at,w=r+.03,M=i+x/2,k=w+.15+b,R=le([new he(.2,.22,.04,24).translate(0,.02,0),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([S,$])=>new he(.022,.022,.05,6).translate(S*.14,.045,$*.14)),q([0,-.2,0],[0,2.95,0],.07,16),new he(.085,.085,.05,16).translate(0,2.97,0),q([0,2.5,.03],[0,3.36,r-.02],.045),new Y(.34,.44,.03).translate(0,3.36,r-.015),new Y(v+.04,x+.04,.025).translate(0,M,r+.0125)]),m=new Y(v,x,.02).translate(0,M,w-.01),p=(S,$,f,T)=>new Y(S,$,.004).translate(f,T,w+.002),y=le([p(.59,.05,0,g-.025),p(.59,.05,0,g+.375),...[-.27,.27].map(S=>p(.05,.35,S,g+.175))]),D=le([new Ss(b,.012,8,40).rotateX(Math.PI/2).translate(0,g,k),new Y(.14,.025,.16).translate(0,g,w+.08),new Y(.22,.14,.012).translate(0,g-.04,w+.006)]);return[[R,s],[m,u],[y,t],[D,a],[Us(k),e]]}function Us(u){const{rim:s,ring:a}=at,t=24,e=5,r=.42,i=12,v=2*Math.PI*a/i,x=[],g=[],b=[];for(let M=0;M<=e;M++){const k=M/e,R=a-.075*k;for(let m=0;m<=t;m++){const p=m/t*Math.PI*2,y=m/t*i,D=k*r/v;x.push(Math.cos(p)*R,s-r*k,u+Math.sin(p)*R),g.push(y+D,y-D)}}for(let M=0;M<e;M++)for(let k=0;k<t;k++){const R=M*(t+1)+k,m=R+t+1;b.push(R,m,R+1,R+1,m,m+1)}const w=new $e;return w.setAttribute("position",new se(x,3)),w.setAttribute("uv",new se(g,2)),w.setIndex(b),w.computeVertexNormals(),w}function qs(u,s){const a=new te,t=[[-1.5,0],[-.75,1],[.75,1],[1.5,0]];for(const e of u){const r=new bs(e.map(([w,M])=>new L(w,0,M)),!0,"centripetal"),i=r.getLength(),v=Math.ceil(i/.25),x=[],g=[];for(let w=0;w<v;w++){const M=r.getPointAt(w/v),k=r.getTangentAt(w/v),R=.18+.32*(.5-.5*Math.cos(w/v*i/5*Math.PI*2));for(const[y,D]of t){const S=M.x-k.z*y,$=M.z+k.x*y;x.push(S,s(S,$)+D*R-.03,$)}const m=w*4,p=(w+1)%v*4;for(let y=0;y<3;y++)g.push(m+y,p+y,m+y+1,m+y+1,p+y,p+y+1)}const b=new $e;b.setAttribute("position",new se(x,3)),b.setIndex(g),b.computeVertexNormals(),a.add(ie(new de(b,new me({color:4606028,roughness:.9,side:Ce}))))}return a}function Bs(){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d"),t=N(17);a.fillStyle="#55575b",a.fillRect(0,0,512,512);for(let e=0;e<16;e++)ce(a,512,t,40+t()*110,t()<.5?"rgba(0,0,0,":"rgba(255,255,255,",.035);for(let e=0;e<7;e++){let r=80+t()*350,i=78+t()*335,v=6.28*t();a.beginPath(),a.moveTo(r,i);for(let x=0;x<23&&(v+=(t()-.5)*1.74,r+=Math.cos(v)*(1+t()*6),i+=Math.sin(v)*(1+t()*6),!(r<4||r>508||i<4||i>508));x++)a.lineTo(r,i);a.strokeStyle="rgba(40,37,32,.125)",a.lineWidth=3,a.stroke(),a.strokeStyle="rgba(29,26,21,.4)",a.lineWidth=.68,a.stroke()}for(let e=0;e<53e3;e++){const r=57+t()*60;a.fillStyle=`rgba(${r},${r},${r+3},${.25+t()*.3})`,a.fillRect(t()*512,t()*512,1,1)}for(let e=0;e<1500;e++){const r=118+t()*30;a.fillStyle=`rgba(${r},${r},${r+2},0.35)`,a.fillRect(t()*512,t()*512,1.3,1.3)}return s}function Ns(){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d"),t=N(27);a.fillStyle="#80786f",a.fillRect(0,0,512,512);for(let e=0;e<10;e++)for(let r=-1;r<6;r++){const i=(r+.5*(e%2))*512/6,v=e*512/10,x=Math.round(150+t()*20);a.fillStyle="rgb("+x+","+(x-3)+","+(x-10)+")",a.fillRect(i+1,v+1,512/6-1.65,512/10-1.65),a.fillStyle="rgba(255,255,244,.32)",a.fillRect(i+1,v+1,512/6-2,1.25)}for(let e=0;e<14;e++)ce(a,512,t,40+t()*120,t()<.5?"rgba(70,65,55,":"rgba(255,252,245,",.05);for(let e=0;e<3e4;e++){const r=138+t()*34;a.fillStyle=`rgba(${r},${r-2},${r-6},${.2+t()*.2})`,a.fillRect(t()*512,t()*512,1,1)}for(let e=0;e<800;e++){const r=105+t()*20;a.fillStyle=`rgba(${r},${r-2},${r-5},0.3)`,a.fillRect(t()*512,t()*512,1.2,1.2)}return s}function Xs(){const s=document.createElement("canvas");s.width=s.height=256;const a=s.getContext("2d"),t=N(51);a.fillStyle="#808080",a.fillRect(0,0,256,256);for(let e=0;e<40;e++)ce(a,256,t,20+t()*60,t()<.5?"rgba(0,0,0,":"rgba(255,255,255,",.3);return s}function Ys(){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d"),t=N(21);a.fillStyle="#84a65c",a.fillRect(0,0,512,512);for(let e=0;e<14;e++)ce(a,512,t,40+t()*110,t()<.5?"rgba(60,110,40,":"rgba(170,200,110,",.08);for(let e=0;e<3e4;e++){const r=t()<.55,i=t();a.fillStyle=r?`rgba(${60+i*30},${105+i*30},${40+i*20},0.45)`:`rgba(${150+i*40},${190+i*30},${100+i*30},0.4)`,a.fillRect(t()*512,t()*512,1,2+t()*3)}return s}function Hs(){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d"),t=N(31);a.fillStyle="#a89f90",a.fillRect(0,0,512,512);for(let e=0;e<16e3;e++){const r=110+t()*110,i=1.5+t()*3.5;a.fillStyle=`rgba(${r+8},${r+2},${r-8},0.7)`,a.beginPath(),a.ellipse(t()*512,t()*512,i,i*(.6+t()*.4),t()*Math.PI,0,Math.PI*2),a.fill()}return s}function Ks(){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d"),t=N(41);a.fillStyle="#b9b3a7",a.fillRect(0,0,512,512);for(let e=0;e<24;e++)ce(a,512,t,30+t()*120,t()<.5?"rgba(90,85,75,":"rgba(235,230,220,",.07);for(let e=0;e<12e3;e++){const r=140+t()*80;a.fillStyle=`rgba(${r},${r-3},${r-10},0.35)`,a.fillRect(t()*512,t()*512,1.4,1.4)}return s}function ce(u,s,a,t,e,r){const i=a()*s,v=a()*s,x=u.createRadialGradient(i,v,0,i,v,t);x.addColorStop(0,`${e}${r})`),x.addColorStop(1,`${e}0)`);for(const g of[-s,0,s])for(const b of[-s,0,s])u.save(),u.translate(g,b),u.fillStyle=x,u.fillRect(i-t,v-t,2*t,2*t),u.restore()}export{be as CAR_COLOURS,ka as addStyleZones,Pa as carKind,Ts as streetResources};
