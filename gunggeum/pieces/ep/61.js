(()=>{ /* 61. 종이비행기 — v2. 옆에서 본 종이비행기(크림 면) + 힘 화살표 + 비행 길 눈금. 사람 손 없음. */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/61-*.webp), 손으로 그린 도식은 뺌 */
const F61=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P61=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F61(S,id,x,y,w,h)},S);
const U61=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[61]={...{"day":"12월 16일","topic":"종이비행기","cat":"하늘을 나는 힘","field":"과학","frame":"v2"},
 cover:{h:"종이비행기는<br>어떻게 날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/61-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"종이비행기",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"던지는 힘","h":"종이비행기는<br>던진 힘으로 나간다","b":"종이비행기엔 엔진이 없어. 앞으로 나가는 힘은 <em>던지는 손</em>에서 받아. 세게 던지면 더 빨리 나가.","steps":["던지기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P61(S,'art/61-s0.webp',X,Y,W,H,'m61a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"던진 힘으로 앞으로",'v28','middle');
    return ()=>U61(im,()=>show(g));}},
  {"k":"받쳐 주는 공기","h":"날개 밑 공기가<br>위로 받쳐 준다","b":"날개가 앞으로 가며 공기를 <em>아래로</em> 밀어. 그러면 공기가 날개를 <em>위로</em> 밀어 줘. 이 힘이 무게를 버텨.","steps":["공기 흘려 보내기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P61(S,'art/61-s1.webp',X,Y,W,H,'m61b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"날개 밑 공기가 받쳐 준다",'v28','middle');
    return ()=>U61(im,()=>show(g));}},
  {"k":"내려앉기","h":"조금씩 느려지며<br>내려앉는다","b":"공기는 앞을 막아서 비행기를 <em>느리게</em> 해. 계속 밀어 줄 엔진이 없으니 조금씩 내려오다 <em>땅에 앉아</em>.","steps":["날려 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P61(S,'art/61-s2.webp',X,Y,W,H,'m61c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"느려지며 내려앉기",'v28','middle');
    return ()=>U61(im,()=>show(g));}}],
 sum:{"lines":["종이비행기는 던진 힘으로<br>앞으로 나간다.","날개가 공기를 아래로 밀면<br>공기가 날개를 받쳐 준다.","공기에 막혀 느려지면서<br>조금씩 내려앉는다."],"words":[["날개","공기를 받아 뜨게 하는 넓은 판"],["무게","땅이 아래로 끌어당기는 힘"],["엔진","계속 밀어 주는 기계"]]},
 end:{...{"q":"종이비행기를 더 빨리 날리려면 어떻게 할까?","a":"더 세게 던져. 앞으로 가는 힘을 던지는 손에서만 받으니까.","h":"날개 넓은 비행기와<br>좁은 비행기를 접어<br>누가 멀리 가나 봐.","btn":"날려 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P61(S,'art/61-end.webp',X,Y,W,H,'m61d',.35);
   return ()=>U61(im);}}};
})();
