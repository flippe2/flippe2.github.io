let n=0;const t=()=>{n=performance.now()+1500},a=()=>{n=0};async function o(){for(;performance.now()<n;)await new Promise(e=>setTimeout(e,80))}export{a,o as c,t as w};
