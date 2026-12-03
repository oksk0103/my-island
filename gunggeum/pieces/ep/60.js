(()=>{ /* 60. 거미줄 — v2. 거미는 단순 실루엣 하나. 안 끈끈한 바퀴살 줄 / 끈끈한 빙글 줄 도식. */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/60-*.webp), 손으로 그린 도식은 뺌 */
const F60=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P60=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F60(S,id,x,y,w,h)},S);
const U60=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[60]={...{"day":"12월 15일","topic":"거미줄","cat":"작은 동물","field":"과학","frame":"v2"},
 cover:{h:"거미는 왜<br>자기 줄에<br>안 걸릴까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/60-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"둥근 거미줄",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"두 가지 줄","h":"거미줄에는<br>두 가지 줄이 있다","b":"가운데서 뻗은 <em>바퀴살 줄</em>은 안 끈끈해. 빙글빙글 도는 줄에만 <em>끈끈한 풀</em>이 묻어 있어.","steps":["줄 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P60(S,'art/60-s0.webp',X,Y,W,H,'m60a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"빙글 줄에만 풀 방울",'v28','middle');
    return ()=>U60(im,()=>show(g));}},
  {"k":"다니는 길","h":"거미는 안 끈끈한<br>줄을 밟고 다닌다","b":"거미는 줄 위를 다닐 때 끈끈하지 않은 <em>바퀴살 줄</em>을 밟아. 끈끈한 줄은 피해 가.","steps":["먹이에게 가기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P60(S,'art/60-s1.webp',X,Y,W,H,'m60b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"안 끈끈한 바퀴살 줄로 가는 거미",'v28','middle');
    return ()=>U60(im,()=>show(g));}},
  {"k":"미끄러운 다리","h":"다리의 털과 막이<br>덜 붙게 해 준다","b":"끈끈한 줄에 닿아도 괜찮아. 거미 다리엔 <em>가지 친 털</em>이 빽빽하고 덜 붙게 하는 <em>막</em>이 덮여 있어.","steps":["다리 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P60(S,'art/60-s2.webp',X,Y,W,H,'m60c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"털 많은 다리는 덜 붙는다",'v28','middle');
    return ()=>U60(im,()=>show(g));}}],
 sum:{"lines":["거미줄엔 안 끈끈한 바퀴살 줄과<br>끈끈한 빙글 줄이 있다.","거미는 안 끈끈한 줄을<br>골라 밟고 다닌다.","다리의 털과 막이<br>줄에 덜 붙게 해 준다."],"words":[["바퀴살 줄","가운데서 밖으로 뻗은 줄"],["빙글 줄","빙글빙글 감긴 끈끈한 줄"],["먹이","살려고 먹는 것"]]},
 end:{...{"q":"거미줄에서 끈끈한 줄은 어느 줄일까?","a":"빙글빙글 도는 줄. 가운데서 뻗은 바퀴살 줄은 안 끈끈해.","h":"밖에서 거미줄을 찾으면<br>바퀴살 줄이 몇 개인지<br>세어 봐.","btn":"세어 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P60(S,'art/60-end.webp',X,Y,W,H,'m60d',.35);
   return ()=>U60(im);}}};
})();
