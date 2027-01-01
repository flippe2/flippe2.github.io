const s=[-910.58,366.58],q=[.99843,-.05599],n=[.05599,.99843],E=(t,T)=>[s[0]+t*q[0]+T*n[0],s[1]+t*q[1]+T*n[1]],R=(t,T)=>{const x=t-s[0],e=T-s[1];return[x*q[0]+e*q[1],x*n[0]+e*n[1]]},p=[[-26.7,-22.7],[-21.6,-22.9],[-17.5,-26.6],[-12.5,-28],[-10.2,-27.2],[23,-27.2],[23,-22],[46.5,-22],[46.5,1],[-.1,1],[-.1,28.6],[-7.5,28.6],[-7.5,27.9],[-22,27.9],[-22,18.4],[-26.7,18.4]].map(t=>E(...t)),l=(t,T)=>{const[x,e]=R(t,T);return x>4&&x<48.5&&e>54&&e<62||x>-28&&x<45&&e>-28&&e<-5&&!(x>23&&e<-18)},m=(t,T)=>{const[x,e]=R(t,T);return x>-28&&x<46.5&&e>-28.3&&e<3&&!(x>23&&e<-18)},d=[[-15.06,-16.6,42.66,-16.6],[-15.06,-6.4,42.66,-6.4]];for(let t=0;t<=24;t++)for(const[T,x]of[[-16.6,-15.4],[-7.6,-6.4]])d.push([-15+2.4*t,T,-15+2.4*t,x]);const r=(()=>{const t=[],T=-Math.atan2(q[1],q[0]),x=-Math.atan2(n[1],n[0]);let e=0;const o=(a,c,i,y)=>{e++,y||t.push([...E(a,c),i+(e*7%3===0?Math.PI:0),e%9===4?2:e%2,e*5%9])};for(let a=0;a<24;a++)o(-13.8+2.4*a,-14.1,T,[4,9,13,20,22].includes(a)),o(-13.8+2.4*a,-9,T,[3,7,12,16,21,23].includes(a));for(let a=0;a<11;a++)o(-8.6+2.5*a,-24.7,T,[0,5,9].includes(a));for(let a=0;a<15;a++)o(-24.2,-18.5+2.52*a,x,[0,4,8,13].includes(a));return t})(),A=`
  if(uStOn>1.5&&wp.x>-944.&&wp.x<-858.&&wp.y>330.&&wp.y<462.){
    vec2 q=wp-vec2(${s[0]},${s[1]});q=vec2(dot(q,vec2(${q[0]},${q[1]})),dot(q,vec2(${n[0]},${n[1]})));
    float px=max(max(length(dFdx(wp)),length(dFdy(wp))),.004);
    #define TRAIT(d,h) clamp(((h)+.5*px-abs(d))/px,0.,min(1.,2.*(h)/px))
    #define ENTRE(v,a,b) step(a,v)*step(v,b)
    #define PAS(v,o,p) (mod((v)-(o)+.5*(p),p)-.5*(p))
    if(q.x>4.&&q.x<48.5&&q.y>54.&&q.y<91.){bays=q.y<62.?0.:white;white=0.;}                       // devant : les cases du plan, en jaune
    else if(q.x>-28.&&q.x<46.5&&q.y>-28.3&&q.y<27.5&&(q.y<-1.8||q.x<-1.4)&&!(q.x>23.&&q.y<-18.)){   // derrière : tout le parking
      white=0.;
      float t=0.;
      t=max(t,ENTRE(q.y,-16.65,-6.35)*ENTRE(q.x,-15.06,42.66)*TRAIT(PAS(q.x,-15.,2.4),.06));          // la double rangée
      t=max(t,ENTRE(q.x,-15.06,42.66)*max(TRAIT(q.y+16.6,.06),TRAIT(q.y+6.4,.06)));
      t=max(t,ENTRE(q.y,-27.1,-22.1)*ENTRE(q.x,-9.95,17.75)*TRAIT(PAS(q.x,-9.85,2.5),.06));           // la rangée du nord
      t=max(t,ENTRE(q.x,-9.91,19.5)*TRAIT(q.y+22.1,.06));
      t=max(t,ENTRE(q.x,17.65,19.5)*ENTRE(q.y,-27.1,-22.1)*max(TRAIT(PAS(q.y,-27.1,1.),.06),TRAIT(q.x-19.44,.06)));
      t=max(t,ENTRE(q.x,-26.4,-21.6)*ENTRE(q.y,-19.8,18.12)*TRAIT(PAS(q.y,-19.75,2.52),.06));         // le long des voies
      t=max(t,ENTRE(q.y,-22.8,18.12)*TRAIT(q.x+21.6,.06));
      float fine=1.-smoothstep(.25,.6,px);                                                             // le chemin piéton
      t=max(t,ENTRE(q.x,-16.6,-15.25)*ENTRE(q.y,-23.2,19.4)*mix(.52,TRAIT(PAS(q.y,-22.9,1.28),.33),fine));
      t=max(t,ENTRE(q.y,18.1,19.4)*ENTRE(q.x,-21.4,-16.9)*mix(.52,TRAIT(PAS(q.x,-21.1,1.),.27),fine));
      vec2 g=q-vec2(-15.9,-23.3);g=vec2(dot(g,vec2(.6897,-.7241)),dot(g,vec2(.7241,.6897)));
      t=max(t,ENTRE(g.x,.4,4.7)*ENTRE(g.y,-.7,.7)*mix(.52,TRAIT(PAS(g.x,1.,1.),.27),fine));
      t=max(t,ENTRE(q.x,-21.9,-15.2)*TRAIT(q.y-21.3,.06));t=max(t,ENTRE(q.y,21.3,26.)*TRAIT(q.x+18.45,.06));
      bays=t;
    }
  }
`;export{p as L,d as a,A as b,l as e,m as o,r as p};
