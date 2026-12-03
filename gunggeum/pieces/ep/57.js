(()=>{ /* 57. 우리 몸의 뼈는 몇 개일까 — v2 관측 노트(숫자·막대 도식, 사람 형체 없음) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/57-*.webp), 손으로 그린 도식은 뺌 */
const F57=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P57=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F57(S,id,x,y,w,h)},S);
const U57=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[57]={...{"day":"12월 12일","topic":"우리 몸의 뼈","cat":"우리 몸","field":"과학","frame":"v2"},
 cover:{h:"우리 몸의<br>뼈는<br>몇 개일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/57-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"뼈",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"어른은 206개","h":"어른의 뼈는<br>206개다","b":"다 자란 어른 몸에는 이름이 붙은 뼈가 보통 <em>206개</em> 있어. 작은 뼈와 큰 뼈가 머리부터 발끝까지 이어져 있어.","steps":["뼈대 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P57(S,'art/57-s0.webp',X,Y,W,H,'m57a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"어른의 뼈대",'v28','middle');
    return ()=>U57(im,()=>show(g));}},
  {"k":"손과 발","h":"뼈의 절반이<br>손과 발에 있다","b":"두 손에 <em>54개</em>, 두 발에 <em>52개</em>가 있어. 합치면 106개로, 206개의 절반보다 많아.","steps":["손발 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P57(S,'art/57-s1.webp',X,Y,W,H,'m57b',.5);
    const g=grp(S,0);tx(g,X+W*.28,Y+H+52,"손뼈",'v28','middle');tx(g,X+W*.72,Y+H+52,"발뼈",'v28','middle');
    return ()=>U57(im,()=>show(g));}},
  {"k":"아기는 더 많다","h":"아기는 뼈 조각이<br>더 많다","b":"갓 태어난 아기의 뼈대는 <em>300개가 넘는</em> 조각이야. 자라면서 몇몇 조각이 서로 붙어 더 큰 뼈가 돼.","steps":["자라기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P57(S,'art/57-s2.webp',X,Y,W,H,'m57c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"자라면서 조각이 붙어 하나로",'v28','middle');
    return ()=>U57(im,()=>show(g));}}],
 sum:{"lines":["어른의 뼈는 보통<br>206개다.","206개 중 절반 넘게<br>손과 발에 있다.","아기 뼈는 300조각이 넘고,<br>자라며 서로 붙는다."],"words":[["뼈대","몸을 받치는 뼈 전체"],["등뼈","등 가운데 줄지어 이어진 뼈"],["절반","똑같이 둘로 나눈 것 중 하나"]]},
 end:{...{"q":"아기와 어른 중 뼈 조각이 더 많은 쪽은?","a":"아기. 자라면서 조각이 붙어 어른은 206개가 돼.","h":"손을 펴고<br>손가락 마디를<br>만지며 세어 봐.","btn":"한 손 뼈 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P57(S,'art/57-end.webp',X,Y,W,H,'m57d',.35);
   return ()=>U57(im);}}};
})();
