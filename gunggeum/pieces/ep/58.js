(()=>{ /* 58. 이는 왜 빠지고 다시 날까 — v2 관측 노트(치아 배열 도식·잇몸 단면) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/58-*.webp), 손으로 그린 도식은 뺌 */
const F58=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P58=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F58(S,id,x,y,w,h)},S);
const U58=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[58]={...{"day":"12월 13일","topic":"젖니와 간니","cat":"우리 몸","field":"과학","frame":"v2"},
 cover:{h:"이는 왜<br>빠지고<br>다시 날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/58-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"젖니 20개","h":"처음 나는 이는<br>젖니다","b":"아기는 태어나서 6~8개월쯤부터 이가 나기 시작해. 처음 나는 <em>젖니</em>는 위아래 10개씩, 모두 <em>20개</em>야.","steps":["젖니 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P58(S,'art/58-s0.webp',X,Y,W,H,'m58a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"젖니 · 위아래 10개씩",'v28','middle');
    return ()=>U58(im,()=>show(g));}},
  {"k":"밑에서 기다리는 이","h":"새 이가 밑에서<br>밀고 올라온다","b":"젖니 아래 잇몸 속에서 새 이가 자라. 새 이가 올라오면 젖니 <em>뿌리</em>가 조금씩 녹아 없어져서 젖니가 흔들리다 빠져.","steps":["새 이 올라오기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P58(S,'art/58-s1.webp',X,Y,W,H,'m58b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"젖니 밑에서 올라오는 새 이",'v28','middle');
    return ()=>U58(im,()=>show(g));}},
  {"k":"간니 32개","h":"간니는 사랑니까지<br>32개다","b":"만 6~7세쯤부터 젖니가 하나씩 <em>간니</em>로 바뀌어. 간니는 맨 안쪽 <em>사랑니</em>까지 세면 위아래 16개씩, 모두 32개야.","steps":["간니 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P58(S,'art/58-s2.webp',X,Y,W,H,'m58c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"간니 · 사랑니까지 32개",'v28','middle');
    return ()=>U58(im,()=>show(g));}}],
 sum:{"lines":["처음 나는 젖니는<br>모두 20개다.","새 이가 밑에서 올라오면<br>젖니 뿌리가 녹아 빠진다.","어른 이(간니)는<br>사랑니까지 32개다."],"words":[["젖니","아기 때 처음 나서 갈게 되는 이"],["간니","젖니가 빠진 자리에 나는 이"],["사랑니","맨 안쪽에 가장 늦게 나는 어금니"]]},
 end:{...{"q":"젖니는 몇 개, 간니는 몇 개였을까?","a":"젖니는 20개, 간니는 사랑니까지 32개야.","h":"거울을 보고<br>내 이를 세어 봐.<br>흔들리는 이도 찾아봐.","btn":"개수 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P58(S,'art/58-end.webp',X,Y,W,H,'m58d',.35);
   return ()=>U58(im);}}};
})();
