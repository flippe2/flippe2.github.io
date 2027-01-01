import{b as H,c as N}from"./climate10-BWEWV3ob.js";import{c as K,m as R,v as W,a as j,r as _,d as B}from"./sunlight-dDhdidMr.js";import{G as Q,o as q,g as Z,P as ee,r as O,V as te,J as oe,m as ae,q as ie,d as se,a as V,t as re,z as J,v as ne,_ as ce,R as le,$ as pe,k as me,aq as fe,X as ve,f as de,c as P}from"./three.core-DkPaGrwO.js";import{w as ue,c as he}from"./cloudField-DnfQBh12.js";import{b as ge}from"./textureBudget-6afHhoj4.js";import{o as xe}from"./allege18-Bp4yijvO.js";import{a as ye,r as we,p as be}from"./images18-IvaLNs_t.js";import{S as T}from"./three.module-C5UKbI7d.js";import{e as Me,b as ze}from"./continuity-QkUBMWmo.js";import{b as ke}from"./packed-aqVrSOWM.js";import{p as Se,b as E}from"./etapes20-CrQ8RcRc.js";function Ce(g){const v=new Q;v.name="Sapinières des Préalpes";const l=new q({uniforms:{dusk:B,rain:_,amber:j,valleyMist:W,mistDensity:R,sunrise:K,season:H},side:Z,vertexShader:`varying vec2 vUv;varying vec3 light;
    uniform vec3 valleyMist,season;uniform float dusk,rain,amber,mistDensity,sunrise;
    void main(){
      vec3 base=instanceMatrix[3].xyz;
      vec3 toEye=cameraPosition-base;
      vec3 lateral=normalize(vec3(toEye.z,0.,-toEye.x));
      vec3 p=base+lateral*position.x*instanceMatrix[0].x+vec3(0.,position.y*instanceMatrix[1].y,0.);
      vUv=uv;
      float variation=instanceMatrix[2].z;
      vec3 fir=mix(vec3(.013,.048,.031),vec3(.098,.192,.082),variation)*(.48+uv.y*.83+.22*uv.x);
      fir*=mix(vec3(1.),vec3(1.17,.86,.63),season.y);
      fir=mix(fir,vec3(.49,.59,.68),season.z*.78*uv.y);
      fir*=mix(vec3(1.),vec3(1.23,.73,.46),amber);
      // The same air as the slope below (alps.js). Any difference leaves
      // dark trees hanging in the mist where their mountain has faded.
      float dist=length(toEye),km=max(0.,dist*.001-.47);
      float sunward=max(0.,dot(-toEye/dist,normalize(vec3(-.55,.75,.38))));
      float air=(1.-exp(-.099*km))*mix(.81,.41,smoothstep(600.,3200.,base.y));
      air+=sunrise*.41*exp(-abs(base.y-162.-72.*sin(base.x*.0021+base.z*.0014))*.0044)*smoothstep(.42,2.6,km);
      air+=exp(-pow(abs(base.y-346.)*.0028,2.))*smoothstep(1.4,6.,km)*(.138+.32*amber);
      air+=.105*amber*exp(-abs(base.y-76.)*.006)*smoothstep(.45,2.,km);
      air=clamp(air+.093*smoothstep(.3,3.1,km),0.,.77);
      vec3 scatter=mix(mix(vec3(.384,.562,.788),vec3(.791,.814,.799),pow(sunward,4.)),vec3(.89,.484,.265),amber);
      vec3 veiled=mix(mix(fir,vec3(.39,.48,.57),rain*(.36+.43*air)),scatter,air);
      light=mix(veiled,fir*vec3(.1,.14,.2)+vec3(.015,.027,.058)*air,dusk);
      float optical=mistDensity*clamp(-(viewMatrix*vec4(base,1.)).z,0.,1330.);
      light=mix(light,valleyMist,(1.-exp(-optical*optical))*(1.-smoothstep(115.,590.,base.y)));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 vUv;varying vec3 light;
    void main(){
      float height=vUv.y;
      float outline=abs(vUv.x-.5)*2.;
      float twig=.5+.5*sin(height*95.+4.*vUv.x+light.g*51.);
      float skirt=(1.-height)*(.57+.27*fract((1.-height)*8.)+.22*twig);
      if(height>.18&&outline>.25&&twig<.06)discard;
      if(outline>max(.044,skirt*smoothstep(.085,.19,height)))discard;
      float layer14=fract((1.-height)*8.+.08*twig);
      gl_FragColor=vec4(light*(.78+.26*layer14+.17*twig),1.);
      #include <colorspace_fragment>
    }`}),m=new ee(1,1);m.translate(0,.42,0);let h=8665;const a=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,t=new O;for(const p of g){const u=p.geometry;if(u.boundingBox.distanceToPoint(new te(-300,0,90))>3300)continue;const r=u.attributes.position.array,d=u.index.array,i=[];for(let o=0;o<d.length;o+=3){const f=3*d[o],e=3*d[o+1],y=3*d[o+2],s=r[f],c=r[f+2],w=r[f+1];if(w<55||w>1510||s*s+c*c>105e5||s>-1340&&s<1540&&c>-1350&&c<980&&(s>660||c>-750)&&(s<1340||c<-70))continue;const b=r[e]-s,S=r[e+2]-c,C=r[e+1]-w,D=r[y]-s,A=r[y+2]-c,F=r[y+1]-w,L=Math.abs(b*A-D*S),U=Math.hypot(C*A-S*F,b*F-C*D)/Math.max(1e-4,L);if(U<.052||U>1.18)continue;const X=Math.sin(.018*s+.033*c)+Math.sin(.037*s-.014*c)+.48*Math.sin(.081*s+.067*c),Y=Math.min(1,Math.max(0,X*.62+.39))*.0045*L;for(let G=0;G<Math.min(10,Math.floor(Y+a()));G++){let M=a(),z=a();M+z>1&&(M=1-M,z=1-z);const $=7+a()*13;i.push(s+b*M+D*z,w+C*M+F*z,c+S*M+A*z,$,a())}}if(!i.length)continue;const n=new oe(m,l,i.length/5);for(let o=0;o<i.length;o+=5){const f=i[o+3];t.makeScale(f*(.44+.36*i[o+4]),f,i[o+4]).setPosition(i[o],i[o+1],i[o+2]),n.setMatrixAt(o/5,t)}n.computeBoundingSphere(),n.boundingSphere.radius+=15,v.add(n)}return v}const x=2048,k=289;function*De(g,v=!1){const l=new Int16Array(g);if(l.length!==x*k)throw new Error("Grille des Alpes incomplète");const m=new Float32Array(l.length);for(let a=0;a<k;a++){let t=0;for(let p=0;p<x;p++){const u=a*x+p;t+=l[u],m[u]=t*.125}}const h=[];for(let a=0;a<x;a+=128){yield;for(const[t,p]of[[0,80],[80,170],[170,k-1]]){const u=129*(p-t+1),r=new Float32Array(u*3),d=new Float32Array(u*2),i=new Uint16Array(128*(p-t)*6);let n=0,o=0;for(let e=t;e<=p;e++){const y=e/(k-1),s=500*80**y;for(let c=a;c<=a+128;c++,n++){const w=c/x,b=c%x*Math.PI*2/x;r[3*n]=-300+s*Math.cos(b),r[3*n+1]=m[e*x+c%x],r[3*n+2]=90+s*Math.sin(b),d[2*n]=w,d[2*n+1]=y,c<a+128&&e<p&&(i[o++]=n,i[o++]=n+1,i[o++]=n+129,i[o++]=n+1,i[o++]=n+130,i[o++]=n+129)}}const f=new de;f.setAttribute("position",new P(r,3)),f.setAttribute("uv",new P(d,2)),f.setIndex(v?we(f,t,p,1.35):new P(i,1)),f.computeBoundingBox(),h.push(f)}}return h}async function I(g){const v=()=>be().loadAsync("/jeu/data/"+g+".webp"),l=g==="alps"?xe(await ge("alpes",v)):await v();return l.wrapS=J,l.colorSpace=ne,l.flipY=!1,l.anisotropy=4,l}function Ae(g){const v=new Uint8Array(65536);let l=39429;for(let t=0;t<v.length;t++)v[t]=(l=l*16807%2147483647)%256;const m=new ce(v,256,256,le);m.wrapS=m.wrapT=J,m.generateMipmaps=!0,m.minFilter=pe,m.magFilter=me,m.needsUpdate=!0;const h=new q({uniforms:{dusk:B,amber:j,rain:_,wind:ze,sun:{value:g},clouds:{value:m}},side:fe,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sun; uniform float dusk,amber,rain,wind;
      uniform sampler2D clouds;
      float n(vec2 uv){return texture2D(clouds,uv/256.).r;}
      float fbm(vec2 p){
        mat2 rot=mat2(1.61,1.29,-1.29,1.61);
        float v=.51*n(p); p=rot*p;
        v+=.26*n(p); p=rot*p;
        v+=.135*n(p); p=rot*p;
        return v+.066*n(p)+.029*n(rot*p);
      }
      void main(){
        vec3 d=normalize(ray);
        float h=max(0.,d.y),s=max(0.,dot(d,sun));
        vec3 c=mix(vec3(.755,.842,.92),vec3(.051,.223,.503),1.-exp(-4.15*h));
        c=mix(c,vec3(1.,.93,.74),.35*pow(s,6.));
        vec2 p=d.xz/(h+.09)*2.55+vec2(81.+.011*wind,13.);
        float mass=fbm(p)+.037*(fbm(p*6.5)-.5);
        float wisps=fbm(p*vec2(.93,2.18)+23.);
        float cover=smoothstep(.53,.685,mass+.055*(wisps-.5))*smoothstep(.095,.27,h);
        float edge=mass-fbm(p-.22*normalize(d.xz+vec2(.001)));
        vec3 cloud=mix(vec3(.59,.73,.87),vec3(1.,.995,.958),smoothstep(-.05,.11,-edge+.046+s*.05));
        c=mix(c,vec3(.95,.98,1.),.17*smoothstep(.54,.76,wisps));
        // Sample into the bank along the light direction to reveal
        // self-shadow and the fine sunlit upper fringe.
        vec2 travel=normalize(sun.xz+.001)*.136;
        float rim10=fbm(p+travel);
        float depth10=smoothstep(.46,.76,.52*rim10+.48*mass);
        cloud*=1.055-.31*depth10+.14*smoothstep(.07,.23,mass-rim10);
        cloud+=vec3(.47,.383,.24)*pow(s,5.)*smoothstep(.02,.14,mass-rim10);
        c=mix(c,cloud,cover*.94);
        float lining=pow(s,7.)*(1.-smoothstep(.0,.11,abs(mass-.595)));
        c+=vec3(.34,.247,.172)*lining;
        c+=vec3(.09,.065,.047)*pow(s,3.)*smoothstep(.53,.81,wisps)*(1.-cover);
        c+=vec3(1.,.89,.68)*(.46*pow(s,52.)+1.35*pow(s,1100.));
        vec3 evening=mix(vec3(1.,.52,.235),vec3(.103,.176,.36),1.-exp(-4.6*h));
        evening=mix(evening,vec3(.93,.405,.2)*(.6+.55*edge+s*.55),cover*.75);
        evening+=vec3(1.,.52,.17)*(.59*pow(s,13.)+1.8*pow(s,340.)+1.25*smoothstep(.99991,.99998,s));
        c=mix(c,evening,amber);
        vec3 night=mix(vec3(.044,.081,.154),vec3(.004,.009,.034),1.-exp(-5.8*h));
        vec2 skyPos=d.xz/(1.+h)*870.;
        float star=n(floor(skyPos)+.5);
        float spark=smoothstep(.992,1.,star)*(1.-smoothstep(.04,.39,length(fract(skyPos)-.5)));
        night+=.52*spark*smoothstep(.09,.46,h)*(1.-cover)+.016*cover;
        night+=vec3(.59,.72,1.)*(.10*pow(s,45.)+1.2*smoothstep(.9998,.99992,s));
        c=mix(c,vec3(.41,.512,.603)*(.52+.63*mass),rain*.93);
        gl_FragColor=vec4(mix(c,mix(night,vec3(.031,.045,.077),rain),dusk),1.);
        #include <colorspace_fragment>
      }`}),a=new V(new ve(6e4,32,18),h);return a.frustumCulled=!1,a.renderOrder=1,a}T.fog_fragment=T.fog_fragment.replace("- fogDensity * fogDensity * vFogDepth * vFogDepth","- pow2( fogDensity * min( vFogDepth, 1330.0 ) )");async function Ke(g,{ownSky:v=!0,trees:l=!0}={}){const[m,h]=await Promise.all([ke("alps.bin"),I("foothills")]),a=new ae,t=new ie(55,1,3,9e4),p=new se({map:h,fog:!1,toneMapped:!1}),u=Ae(g),r={value:h},d={value:0};p.onBeforeCompile=e=>{Object.assign(e.uniforms,ue),N(e),e.uniforms.uSharpAtlas=r,Object.assign(e.uniforms,{dusk:B,amber:j,rain:_,valleyMist:W,mistDensity:R,sunrise:K}),e.uniforms.uAtlasFade=d,e.uniforms.grit=u.material.uniforms.clouds,e.vertexShader=`varying vec3 terrainPoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrainPoint=position;`),e.fragmentShader=he+`uniform sampler2D grit,uSharpAtlas; uniform float uAtlasFade,dusk,amber,rain,mistDensity,sunrise; uniform vec3 valleyMist; varying vec3 terrainPoint;
`+e.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      if(uAtlasFade>0.) diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(uSharpAtlas,vMapUv).rgb,uAtlasFade);
      vec3 p=terrainPoint;
      vec3 face=normalize(cross(dFdx(p),dFdy(p)));
      float cliff=(1.-smoothstep(.5,.87,abs(face.y)))*smoothstep(.046,.144,diffuseColor.b);
      vec2 bedding=vec2((p.x-p.z)*.82,p.y-.176*p.x+.08*p.z);
      vec2 tilt=mat2(.932,.362,-.362,.932)*bedding;
      float warp=texture2D(grit,tilt/21900.).r-.5;
      float layers=texture2D(grit,(bedding+warp*vec2(73.,61.))/vec2(11600.,2730.)).r-.5;
      float erosion=texture2D(grit,(tilt+warp*47.)/2860.).r-.5;
      float forest=clamp((diffuseColor.g-diffuseColor.r)*14.,0.,1.);
      diffuseColor.rgb*=1.+cliff*(layers*.44+erosion*.47)+forest*erosion*.24;
      vec3 delta=p-cameraPosition;
      float distanceKm=max(0.,length(delta)*.001-.47);
      float sunward=max(0.,dot(normalize(delta),normalize(vec3(-.55,.75,.38))));
      float air=(1.-exp(-.099*distanceKm))*mix(.81,.41,smoothstep(600.,3200.,p.y));
      vec3 scatter=mix(vec3(.384,.562,.788),vec3(.791,.814,.799),pow(sunward,4.));
      float cloudShade=1.11-.34*lightThroughClouds(p.xz+p.y*vec2(.73,-.5));
      vec2 ridge8=bedding+vec2(warp*75.+erosion*7.,warp*36.+layers*5.);
      float fold=texture2D(grit,ridge8/vec2(8270.,1060.)).r-.5;
      float joint=texture2D(grit,tilt/vec2(900.,6900.)).r-.5;
      float faceLight=clamp(dot(face,normalize(vec3(-.55,.75,.38))),-.6,.88);
      vec3 stone=vec3(.248,.245,.244)*(1.+.45*layers+.72*fold+.31*joint+.26*faceLight);
      float veins=smoothstep(.17,.48,fold+.39*joint);
      diffuseColor.rgb=mix(diffuseColor.rgb,stone,cliff*.31);
      diffuseColor.rgb*=1.+cliff*(.38*fold-.23*veins)+forest*.34*joint;
      // World-space erosion and mixed stands keep nearby hillsides legible
      // when the source imagery runs out of resolution.
      vec2 rock10=vec2(p.x*.79-p.z*.63,p.y+.17*p.x-.23*p.z);
      float scree10=texture2D(grit,rock10/vec2(1740.,544.)+warp*.04).r-.5;
      float ribs10=texture2D(grit,rock10/vec2(397.,1760.)).r-.5;
      vec2 copse10=p.xz+vec2(erosion,warp)*5.;
      float fir10=texture2D(grit,copse10/vec2(1140.,1120.)).r;
      float fringe10=texture2D(grit,(copse10+vec2(1.9,2.35))/1120.).r;
      float woods10=smoothstep(.23,.76,forest+.65*layers+.45*joint)*(1.-smoothstep(1220.,1730.,p.y));
      float glade10=smoothstep(.09,.42,erosion+warp*.56);
      woods10*=1.-.76*glade10;
      vec3 canopy10=mix(vec3(.037,.089,.059),vec3(.176,.276,.122),fir10);
      canopy10*=.86+.74*(fir10-fringe10)+.23*faceLight;
      canopy10*=mix(vec3(1.),vec3(1.51,.82,.53),biome10.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,canopy10,.62*woods10);
      diffuseColor.rgb*=1.+cliff*(scree10*.68+ribs10*.42);
      diffuseColor.rgb*=mix(vec3(1.),vec3(1.33,.87,.64),biome10.y*forest*.84);
      float snow=smoothstep(1920.,2390.,p.y+warp*426.+layers*152.+joint*104.);
      snow*=smoothstep(.36,.81,abs(face.y)+fold*.39);
      vec3 ice=mix(vec3(.477,.594,.73),vec3(1.,.976,.911),smoothstep(.04,.86,faceLight+fold*.36));
      snow=max(snow,biome10.z*smoothstep(.32,.85,abs(face.y)+.32*fold)*(1.-.51*woods10));
      diffuseColor.rgb=mix(diffuseColor.rgb,ice,snow*.89);
      float mist8=exp(-pow(abs(p.y-346.)*.0028,2.))*smoothstep(1.4,6.,distanceKm);
      float belt14=exp(-abs(p.y-162.-72.*sin(p.x*.0021+p.z*.0014))*.0044);
      air+=sunrise*.41*belt14*smoothstep(.42,2.6,distanceKm);
      air+=mist8*(.138+.32*amber)+.105*amber*exp(-abs(p.y-76.)*.006)*smoothstep(.45,2.,distanceKm);
      vec2 uv8=delta.xz/max(length(delta.xz),1.)*vec2(.32,.23);
      float beam8=lightThroughClouds(uv8*12600.+cameraPosition.xz);
      scatter+=vec3(.19,.134,.068)*(1.-beam8)*pow(sunward,2.)*(1.-rain);
      air=clamp(air+.093*smoothstep(.3,3.1,distanceKm),0.,.77);
      scatter=mix(scatter,vec3(.89,.484,.265),amber);
      vec3 terrain=diffuseColor.rgb*cloudShade*mix(vec3(.93,.96,1.),vec3(1.12,.665,.413),amber);
      terrain=mix(terrain,vec3(.39,.48,.57),rain*(.53+.43*air));
      vec3 alpenglow=mix(terrain,scatter,air);
      diffuseColor.rgb=mix(alpenglow,terrain*vec3(.066,.104,.18)+vec3(.015,.027,.058)*air,dusk);
      // Continue the city's exponential fog across the valley floor.
      // Above the inversion, retain the mountain's own optical depth.
      float dz7=-(viewMatrix*vec4(p,1.)).z;
      float optical=mistDensity*clamp(dz7,0.,1330.);
      float valleyAir=(1.-exp(-optical*optical))*(1.-smoothstep(115.,590.,p.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,valleyMist,valleyAir);
    `)},v&&a.add(u);const i=(await Se(De(m,!0),E)).map(e=>new V(e,p));a.add(...i),await E();const n=i.map(e=>ye(e.geometry)),o=new re,f=new O;return{scene:a,camera:t,async sharpen(){r.value=await I("alps"),l&&a.add(Ce(i))},update(e,y=1/60){p.map!==r.value&&(d.value=Me(d.value,y,.9),d.value===1&&(p.map=r.value,d.value=0,h.dispose())),t.position.copy(e.position),t.quaternion.copy(e.quaternion),(t.aspect!==e.aspect||t.fov!==e.fov)&&(t.aspect=e.aspect,t.fov=e.fov,t.updateProjectionMatrix()),u.position.copy(e.position),t.updateMatrixWorld(),o.setFromProjectionMatrix(f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(let s=0;s<i.length;s++)i[s].visible=n[s](o)}}}export{Ke as c};
