const o=`
float cover=smoothstep(.29,.66,abs(wn.y));
if(cover>.0){
  vec2 frost=vWPos.xz;
  float wind11=.45*sin(.86*frost.x+.36*frost.y)+.25*sin(2.7*frost.y+1.53*frost.x);
  float fleck11=fract(sin(dot(floor(frost*11.),vec2(127.1,311.7)))*43758.5453)-.5;
  float grain11=1.+wind11*.05+fleck11*.123*(1.-smoothstep(20.,65.,distance(cameraPosition,vWPos)));
  float face11=dot(wn*sign(wn.y),normalize(vec3(-.78,.41,.56)));
  vec3 ice11=mix(vec3(.31,.51,.78),vec3(.86,.93,1.),smoothstep(-.6,.92,face11));
  diffuseColor.rgb=mix(diffuseColor.rgb,ice11*grain11,cover);
  totalEmissiveRadiance+=cover*vec3(.044,.089,.176)*grain11;
}`;export{o as s};
