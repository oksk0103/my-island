(()=>{ /* 59. 눈 깜빡임 — v2. 사람 얼굴 없이 눈 하나(앞에서 본 도식)만. */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/59-*.webp), 손으로 그린 도식은 뺌 */
const F59=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P59=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F59(S,id,x,y,w,h)},S);
const U59=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[59]={...{"day":"12월 14일","topic":"눈 깜빡임","cat":"우리 몸","field":"과학","frame":"v2"},
 cover:{h:"눈은 왜<br>깜빡일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/59-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"깜빡이는 눈",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"눈물 이불","h":"깜빡이면 눈물이<br>눈을 덮는다","b":"눈을 한 번 감았다 뜨면 <em>눈물</em>이 눈 앞을 얇게 덮어. 그래서 눈이 마르지 않고 촉촉해.","steps":["깜빡"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P59(S,'art/59-s0.webp',X,Y,W,H,'m59a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"눈물이 눈 앞을 얇게 덮는다",'v28','middle');
    return ()=>U59(im,()=>show(g));}},
  {"k":"와이퍼","h":"눈꺼풀이<br>먼지를 쓸어 낸다","b":"눈에 작은 <em>먼지</em>가 들어와도 깜빡일 때 눈꺼풀이 자동차 와이퍼처럼 쓸어 내.","steps":["깜빡"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P59(S,'art/59-s1.webp',X,Y,W,H,'m59b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"눈꺼풀이 먼지를 쓸어 낸다",'v28','middle');
    return ()=>U59(im,()=>show(g));}},
  {"k":"몇 번?","h":"1분에<br>15번쯤 깜빡인다","b":"어른은 보통 <em>1분에 15번</em>쯤 깜빡여. 한 시간이면 900번이야. 너무 빨라서 깜빡이는 줄도 몰라.","steps":["1분 재기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P59(S,'art/59-s2.webp',X,Y,W,H,'m59c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"1분에 15번쯤 깜빡",'v28','middle');
    return ()=>U59(im,()=>show(g));}}],
 sum:{"lines":["깜빡이면 눈물이<br>눈 앞을 덮어 촉촉해진다.","눈꺼풀은 먼지를<br>쓸어 내는 와이퍼다.","어른은 1분에<br>15번쯤 깜빡인다."],"words":[["눈꺼풀","눈을 덮었다 열었다 하는 살갗"],["눈물","눈을 적시고 씻어 주는 물"],["깜빡이다","눈을 짧게 감았다 뜨다"]]},
 end:{...{"q":"눈을 오래 안 깜빡이면 어떻게 될까?","a":"눈물이 말라서 눈이 따갑고 뻑뻑해져.","h":"가족이 1분 동안<br>몇 번 깜빡이는지<br>세어 봐.","btn":"세어 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P59(S,'art/59-end.webp',X,Y,W,H,'m59d',.35);
   return ()=>U59(im);}}};
})();
