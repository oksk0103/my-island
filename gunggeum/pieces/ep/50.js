(()=>{ // 50. 펭귄은 왜 발이 안 얼까 — v2 관측 노트 (실루엣은 화면당 하나, 발·혈관 도식 중심)
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/50-*.webp), 손으로 그린 도식은 뺌 */
const F50=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P50=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F50(S,id,x,y,w,h)},S);
const U50=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[50]={...{"day":"12월 5일","topic":"펭귄의 발","cat":"추위 버티기","field":"과학","frame":"v2"},
 cover:{h:"펭귄은 왜<br>발이 안 얼까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/50-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"얼음 위 황제펭귄",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"맨발","h":"펭귄은 얼음 위에<br>맨발로 서 있다","b":"몸은 <em>깃털</em>과 두꺼운 기름층이 덮어 줘. 그런데 발에는 깃털이 없고 기름살도 거의 없어.","steps":["덮개 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P50(S,'art/50-s0.webp',X,Y,W,H,'m50a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"얼음 위에 맨발로 선 펭귄",'v28','middle');
    return ()=>U50(im,()=>show(g));}},
  {"k":"열 건네기","h":"가는 피와 오는 피가<br>열을 주고받는다","b":"발로 내려가는 따뜻한 피가 옆에서 올라오는 찬 피에게 <em>열을 건네</em>. 그래서 열을 덜 잃어.","steps":["열 건네기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P50(S,'art/50-s1.webp',X,Y,W,H,'m50b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"내려가는 피가 올라오는 피에 열을 건넨다",'v28','middle');
    return ()=>U50(im,()=>show(g));}},
  {"k":"발꿈치로 버티기","h":"발꿈치로 버티며<br>발가락을 든다","b":"펭귄은 발꿈치와 꼬리로 버티고 발가락을 얼음에서 들기도 해. 그러면 얼음에 <em>닿는 곳</em>이 줄어.","steps":["버티기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P50(S,'art/50-s2.webp',X,Y,W,H,'m50c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"꼬리까지 얼음을 짚고 버틴다",'v28','middle');
    return ()=>U50(im,()=>show(g));}}],
 sum:{"lines":["펭귄 발에는 깃털도<br>기름살도 거의 없다.","발로 가는 피와 돌아오는 피가<br>열을 주고받아 열을 덜 잃는다.","발꿈치와 꼬리로 버티며<br>발가락을 얼음에서 들기도 한다."],"words":[["맨발","아무것도 덮지 않은 발"],["핏줄","피가 지나가는 길"],["기름층","살갗 밑에서 추위를 막는 기름 살"]]},
 end:{...{"q":"얼음 위 펭귄 발은 얼마나 차가울까?","a":"얼기 직전까지 식지만 얼지는 않아.","h":"한 손은 주머니에,<br>한 손은 찬 컵에 댄 뒤<br>두 손을 맞잡아 봐.","btn":"열이 가는 길"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P50(S,'art/50-end.webp',X,Y,W,H,'m50d',.35);
   return ()=>U50(im);}}};
})();
