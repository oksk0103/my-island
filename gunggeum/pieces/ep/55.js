(()=>{ /* 55. 씨앗은 어떻게 싹틀까 — v2 관측 노트(단면도) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/55-*.webp), 손으로 그린 도식은 뺌 */
const F55=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P55=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F55(S,id,x,y,w,h)},S);
const U55=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[55]={...{"day":"12월 10일","topic":"씨앗의 싹트기","cat":"식물의 한살이","field":"과학","frame":"v2"},
 cover:{h:"씨앗은<br>어떻게<br>싹틀까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/55-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"싹튼 콩",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"깨어날 준비","h":"물을 먹으면<br>씨앗이 깨어난다","b":"씨앗이 싹트려면 <em>물</em>과 공기, 알맞은 온도가 필요해. 물을 먹은 씨앗은 통통하게 부풀어.","steps":["물 주기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P55(S,'art/55-s0.webp',X,Y,W,H,'m55a',.5);
    const g=grp(S,0);tx(g,X+W*.28,Y+H+52,"마른 씨앗",'v28','middle');tx(g,X+W*.72,Y+H+52,"물 먹은 씨앗",'v28','middle');
    return ()=>U55(im,()=>show(g));}},
  {"k":"뿌리가 먼저","h":"뿌리가 먼저<br>아래로 뻗는다","b":"부푼 씨앗은 대개 <em>뿌리</em>가 먼저 껍질을 뚫고 나와 아래로 자라. 그다음에 <em>싹</em>이 위로 올라와.","steps":["뿌리 내리기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P55(S,'art/55-s1.webp',X,Y,W,H,'m55b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"뿌리는 아래로, 싹은 위로",'v28','middle');
    return ()=>U55(im,()=>show(g));}},
  {"k":"씨앗 속 도시락","h":"씨앗 속에<br>먹이가 들어 있다","b":"잎이 스스로 양분을 만들기 전까지 싹은 씨앗에 모아 둔 <em>양분</em>을 먹고 자라. 떡잎에 양분을 담은 씨앗도 있어.","steps":["열어 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P55(S,'art/55-s2.webp',X,Y,W,H,'m55c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"씨앗 속에 모아 둔 양분",'v28','middle');
    return ()=>U55(im,()=>show(g));}}],
 sum:{"lines":["씨앗은 물·공기·알맞은 온도가<br>있으면 깨어난다.","뿌리가 먼저 아래로,<br>싹은 그다음 위로 자란다.","싹은 씨앗에 모아 둔<br>양분을 먹고 자란다."],"words":[["싹","씨앗에서 처음 돋아나는 어린 줄기와 잎"],["떡잎","씨앗에서 맨 처음 나오는 잎"],["양분","자라는 데 필요한 먹이"]]},
 end:{...{"q":"바싹 마른 흙 속 씨앗도 싹이 틀까?","a":"아니. 씨앗이 깨어나려면 물이 있어야 해.","h":"젖은 솜 위에 콩을<br>올려 두고 며칠 동안<br>지켜봐.","btn":"며칠 뒤"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P55(S,'art/55-end.webp',X,Y,W,H,'m55d',.35);
   return ()=>U55(im);}}};
})();
