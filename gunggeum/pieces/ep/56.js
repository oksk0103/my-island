(()=>{ /* 56. 공룡 화석은 어떻게 생겼을까 — v2 관측 노트(지층 단면) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/56-*.webp), 손으로 그린 도식은 뺌 */
const F56=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P56=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F56(S,id,x,y,w,h)},S);
const U56=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[56]={...{"day":"12월 11일","topic":"공룡 화석","cat":"땅과 화석","field":"과학","frame":"v2"},
 cover:{h:"공룡 화석은<br>어떻게<br>생겼을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/56-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"바위 속 공룡 뼈",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"빨리 덮이기","h":"진흙과 모래에<br>빨리 덮인다","b":"공룡이 죽은 뒤 진흙이나 모래에 <em>빨리</em> 덮이면, 단단한 뼈가 썩지 않고 남을 수 있어.","steps":["흙 덮기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P56(S,'art/56-s0.webp',X,Y,W,H,'m56a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"진흙과 모래에 빨리 덮인 뼈",'v28','middle');
    return ()=>U56(im,()=>show(g));}},
  {"k":"돌로 바뀌기","h":"뼈가 천천히<br>돌로 바뀐다","b":"땅속 물에 녹아 있던 <em>돌 성분</em>이 뼈 속 작은 구멍으로 조금씩 스며들어. 아주 오랜 시간이 지나면 뼈가 돌이 돼.","steps":["오랜 시간 뒤"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P56(S,'art/56-s1.webp',X,Y,W,H,'m56b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"땅속 물이 스며들어 돌이 된 뼈",'v28','middle');
    return ()=>U56(im,()=>show(g));}},
  {"k":"다시 드러나기","h":"땅이 깎이면<br>화석이 드러난다","b":"비와 바람에 위쪽 바위가 아주 오랫동안 조금씩 깎이면 화석이 드러나. 과학자는 그걸 찾아 조심조심 꺼내.","steps":["화석 찾기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P56(S,'art/56-s2.webp',X,Y,W,H,'m56c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"깎인 바위에서 드러난 화석",'v28','middle');
    return ()=>U56(im,()=>show(g));}}],
 sum:{"lines":["진흙과 모래에 빨리 덮인<br>뼈가 남는다.","땅속 물의 돌 성분이 스며<br>뼈가 돌로 바뀐다.","위쪽 바위가 깎이면<br>화석이 드러난다."],"words":[["화석","아주 오래전 생물의 몸이나 흔적이 돌 속에 남은 것"],["지층","흙과 모래가 켜켜이 쌓여 생긴 층"],["흔적 화석","발자국처럼 생물이 남긴 자국"]]},
 end:{...{"q":"공룡 발자국도 화석일까?","a":"응. 발자국처럼 생물이 남긴 흔적도 화석이야.","h":"박물관이나 도감에서<br>공룡 화석을 찾아<br>모양을 살펴봐.","btn":"발자국 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P56(S,'art/56-end.webp',X,Y,W,H,'m56d',.35);
   return ()=>U56(im);}}};
})();
