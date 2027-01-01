import{b as v}from"./continuity-QkUBMWmo.js";import{_ as w,R as U,k as b,z as x}from"./three.core-DkPaGrwO.js";const r=256,n=new w(new Uint8Array(r*r).fill(128),r,r,U);n.magFilter=n.minFilter=b;n.wrapS=n.wrapT=x;n.needsUpdate=!0;const G={uCloudField:{value:n},uCloudTime:v},M=`
uniform sampler2D uCloudField;
uniform float uCloudTime;
float lightThroughClouds(vec2 p){
  vec2 q=p/5900.+vec2(.376,.273)+vec2(.00108,.00035)*uCloudTime;
  float shade=texture2D(uCloudField,q).r;
  return smoothstep(.28,.71,shade);
}`;function P(){const i=new Uint8Array(r*r),t=(e,u)=>{let a=Math.imul(e,1597334677)^Math.imul(u,3812015801);return a=Math.imul(a^a>>>16,2246822519),(a>>>16)/65535},c=e=>e*e*(3-2*e),l=(e,u,a)=>e+(u-e)*a;for(let e=0;e<r;e++)for(let u=0;u<r;u++){let a=0;for(let o=4;o<=64;o*=2){const d=u*o/r,s=e*o/r,f=d|0,p=s|0,g=c(d-f),y=c(s-p),m=h=>l(t(f,h),t((f+1)%o,h),g);a+=l(m(p),m((p+1)%o),y)*2/o}i[e*r+u]=Math.round(255*a)}return i}async function C(){const i=await navigator.gpu?.requestAdapter();if(!i)throw Error("WebGPU indisponible");const t=await i.requestDevice();try{const c=t.createShaderModule({code:`
    @group(0) @binding(0) var<storage,read_write> result:array<u32>;
    fn hash(x:u32,y:u32)->f32{
      var h=(x*1597334677u)^(y*3812015801u);
      h=(h^(h>>16u))*2246822519u;
      return f32(h>>16u)/65535.;
    }
    @compute @workgroup_size(8,8)
    fn main(@builtin(global_invocation_id) id:vec3u){
      var f=0.;
      for(var s=4u;s<=64u;s=s*2u){
        let uv=vec2f(id.xy)*f32(s)/256.;
        let a=smoothstep(vec2f(0.),vec2f(1.),fract(uv));
        let i=vec2u(uv);
        let j=(i+vec2u(1u))%vec2u(s);
        f+=mix(mix(hash(i.x,i.y),hash(j.x,i.y),a.x),
               mix(hash(i.x,j.y),hash(j.x,j.y),a.x),a.y)*2./f32(s);
      }
      result[id.x+id.y*256u]=u32(round(255.*f));
    }`}),l=await t.createComputePipelineAsync({layout:"auto",compute:{module:c,entryPoint:"main"}}),e=4*r*r,u=t.createBuffer({size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=t.createBuffer({size:e,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),o=t.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u}}]}),d=t.createCommandEncoder(),s=d.beginComputePass();return s.setPipeline(l),s.setBindGroup(0,o),s.dispatchWorkgroups(32,32),s.end(),d.copyBufferToBuffer(u,0,a,0,e),t.queue.submit([d.finish()]),await a.mapAsync(GPUMapMode.READ),Uint8Array.from(new Uint32Array(a.getMappedRange()))}finally{t.destroy()}}function R(){const i=(t,c)=>{n.image.data=t,n.needsUpdate=!0,document.documentElement.dataset.clouds=c};i(P(),"cpu"),new URLSearchParams(location.search).get("webgpu")==="1"&&C().then(t=>i(t,"webgpu")).catch(()=>{})}export{M as c,R as p,G as w};
