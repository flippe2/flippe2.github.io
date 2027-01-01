import{S as r}from"./three.module-C5UKbI7d.js";function e(a,i,s){const t=r[a],o=t.replace(i,()=>s);t===o&&console.warn("Rendu 18, retouche sans effet : "+a),r[a]=o}e("lights_physical_pars_fragment","uniform sampler2D dfgLUT;",`
vec2 dfg18(float rough,float dotNV){
  vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float a=min(r.x*r.x,exp2(-9.28*dotNV))*r.x+r.y;
  return vec2(-1.04,1.04)*a+r.zw;
}`);e("lights_physical_pars_fragment","textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg","dfg18(roughness,dotNV)");e("lights_fragment_begin","textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg","dfg18(material.roughness,dotNVms)");e("lights_fragment_begin","vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );",`
#ifndef SKY18
  // Un métal n'a que ce reflet pour lumière indirecte : le lui laisser.
  #define SKY18 mix(1.,.3,smoothstep(.15,.4,material.roughness)*(1.-material.metalness))
#endif
vec3 radiance = SKY18*getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );`);e("shadowmap_pars_fragment",/float getShadow\( sampler2DShadow shadowMap,/,`
vec4 tent18(vec2 f,out vec2 a,out vec2 b){
  vec2 w0=2.-f,w1=1.+f;
  a=-1.+1./w0;b=1.+f/w1;
  return vec4(w0.x*w0.y,w1.x*w0.y,w0.x*w1.y,w1.x*w1.y)/9.;
}
float smooth18(sampler2DShadow map,vec2 size,vec3 p){
  vec2 s=p.xy*size,f=fract(s+.5),base=s-f,a,b;
  vec4 w=tent18(f,a,b);
  a=(base+a)/size;b=(base+b)/size;
  return dot(w,vec4(texture(map,vec3(a,p.z)),texture(map,vec3(b.x,a.y,p.z)),
    texture(map,vec3(a.x,b.y,p.z)),texture(map,vec3(b,p.z))));
}
#if NUM_DIR_LIGHT_SHADOWS == 2
// Grande carte fixe de la ville : voir ombres18.js. Au loin, un pixel couvre plusieurs
// mailles : écarter d'autant quatre lectures fixes, qui restent continues à tout écart.
float wide18(sampler2DShadow map,vec2 size,vec3 p,float spread){
  vec2 o=vec2(.5*spread)/size;
  return .25*(texture(map,vec3(p.xy+o,p.z))+texture(map,vec3(p.xy-o,p.z))
    +texture(map,vec3(p.x+o.x,p.y-o.y,p.z))+texture(map,vec3(p.x-o.x,p.y+o.y,p.z)));
}
float town18(sampler2DShadow map,vec2 size,float bias,float strength,vec4 c,float spread){
  vec2 e=abs(c.xy-.5);
  float edge=smoothstep(.485,.5,max(e.x,e.y));
  if(edge>=1.||c.z>1.)return 1.;
  return mix(1.,wide18(map,size,vec3(c.xy,c.z+bias),spread),(1.-edge)*strength);
}
#endif
float getShadow( sampler2DShadow shadowMap,`);e("shadowmap_pars_fragment",/vec2 texelSize = vec2\( 1\.0 \) \/ shadowMapSize;\s*vec2 radius = shadowRadius \* texelSize;[\s\S]*?float phi = interleavedGradientNoise[\s\S]*?\) \* 0\.2;/,"shadow=smooth18(shadowMap,shadowMapSize,shadowCoord.xyz);");e("lights_fragment_begin","#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`
#if NUM_DIR_LIGHT_SHADOWS == 2 && defined( USE_SHADOWMAP ) && defined( RE_Direct )
  getDirectionalLightInfo(directionalLights[0],directLight);
  {
    vec4 near18=vDirectionalShadowCoord[0],far18=vDirectionalShadowCoord[1];
    vec2 size18=directionalLightShadows[1].shadowMapSize,foot18=fwidth(far18.xy)*size18;
    float spread18=clamp(max(foot18.x,foot18.y),1.1,4.);
    // Sur un mur presque parallèle au soleil, une maille couvre une grande profondeur.
    float slant18=max(.09,dot(geometryNormal,directLight.direction));
    float slope18=2.3*spread18/size18.x*min(9.,sqrt(1.-slant18*slant18)/slant18);
    if(receiveShadow){
      vec2 e18=abs(near18.xy-.5);
      float out18=smoothstep(.42,.492,max(e18.x,e18.y)),lit18=1.;
      if(out18<1.)lit18=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,
        directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,near18);
      if(out18>0.)lit18=mix(lit18,town18(directionalShadowMap[1],size18,directionalLightShadows[1].shadowBias-slope18,
        directionalLightShadows[1].shadowIntensity,far18,spread18),out18);
      directLight.color*=lit18;
    }
  }
  RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);const l=`{
          float top18=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
          float low18=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
          diffuseColor.rgb*=1.+.43*(1.-smoothstep(.02,.045,top18-low18))*(1.-smoothstep(.125,.17,top18));
        }`;export{l as p};
