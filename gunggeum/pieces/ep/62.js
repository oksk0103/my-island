(()=>{ /* v191: 마그마·용암은 실제 빛깔(주황빛 빨강) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/62-*.webp), 손으로 그린 도식은 뺌 */
const F62=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P62=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F62(S,id,x,y,w,h)},S);
const U62=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[62]={...{"day":"12월 17일","topic":"화산","cat":"땅속","field":"과학","frame":"v2"},
 cover:{h:"화산은 왜<br>터질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/62-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"화산",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"녹은 돌","h":"땅속 깊은 곳에서<br>돌이 녹는다","b":"땅속 아주 깊은 곳은 무척 뜨거워서 어떤 돌은 천천히 녹아. 녹아서 걸쭉하게 흐르는 돌을 <em>마그마</em>라고 해.","steps":["깊이 내려가기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P62(S,'art/62-s0.webp',X,Y,W,H,'m62a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"땅속 깊은 곳의 녹은 돌 · 마그마",'v28','middle');
    return ()=>U62(im,()=>show(g));}},
  {"k":"떠오르기","h":"마그마는<br>위로 올라와 고인다","b":"마그마는 둘레의 단단한 돌보다 <em>가벼워</em>. 그래서 위로 올라와 땅속 <em>마그마 방</em>에 모여.","steps":["떠오르기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P62(S,'art/62-s1.webp',X,Y,W,H,'m62b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"올라와 모인 마그마 방",'v28','middle');
    return ()=>U62(im,()=>show(g));}},
  {"k":"거품","h":"거품이 마그마를<br>밀어 올린다","b":"마그마 속엔 <em>가스</em>가 녹아 있어. 위로 올라오면 사이다처럼 거품이 생겨 마그마를 밀어 올려. 밖으로 나온 마그마는 <em>용암</em>이야.","steps":["올라오기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P62(S,'art/62-s2.webp',X,Y,W,H,'m62c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"거품이 밀어 올린 마그마 · 용암",'v28','middle');
    return ()=>U62(im,()=>show(g));}}],
 sum:{"lines":["땅속 깊은 곳에서 돌이 녹은 것이<br>마그마다.","마그마는 둘레 돌보다 가벼워서<br>위로 올라와 모인다.","가스 거품이 밀어 올리면<br>밖으로 나와 용암이 된다."],"words":[["마그마","땅속에서 녹아 흐르는 돌"],["용암","땅 밖으로 나온 마그마"],["분화구","화산 꼭대기의 움푹한 구멍"]]},
 end:{...{"q":"우리나라에도 화산이 있을까?","a":"있어. 한라산도 화산이고, 꼭대기 분화구 안에 백록담 호수가 있어.","h":"사이다를 컵에 따르고<br>거품이 어디서<br>올라오나 봐.","btn":"한라산 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P62(S,'art/62-end.webp',X,Y,W,H,'m62d',.35);
   return ()=>U62(im);}}};
})();
