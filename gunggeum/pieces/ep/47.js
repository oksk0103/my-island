(()=>{ /* 47. 나무는 겨울을 어떻게 날까 — 겨울눈. 새 틀(v2): 관측 노트 */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/47-*.webp), 손으로 그린 도식은 뺌 */
const F47=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P47=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F47(S,id,x,y,w,h)},S);
const U47=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[47]={...{"day":"과학 16","topic":"겨울눈","cat":"나무의 겨울","field":"과학","frame":"v2"},
 cover:{h:"나무는<br>겨울을 어떻게<br>날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/47-tree.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"잎 진 나무와 겨울눈",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"잎 떨구기","h":"나무는 겨울 전에<br>잎을 떨군다","b":"잎을 달고 있으면 몸속 물이 자꾸 빠져나가. 그래서 나무는 잎을 떨궈 <em>물을 아껴</em>.","steps":["잎 떨구기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P47(S,'art/47-s0.webp',X,Y,W,H,'m47a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"잎을 떨궈 물을 아낀다",'v28','middle');
    return ()=>U47(im,()=>show(g));}},
  {"k":"겨울눈","h":"가지 끝에는<br>겨울눈이 있다","b":"겨울눈은 <em>지난여름</em>에 미리 만들어 둔 봉오리야. 속에는 봄에 펼칠 작은 <em>잎과 꽃</em>이 접혀 있어.","steps":["속 들여다보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P47(S,'art/47-s1.webp',X,Y,W,H,'m47b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"겨울눈 속에 접힌 잎과 꽃",'v28','middle');
    return ()=>U47(im,()=>show(g));}},
  {"k":"겨울눈의 옷","h":"겨울눈은<br>옷을 입었다","b":"많은 겨울눈은 <em>비늘</em> 조각이 겹겹이 덮어서 안을 지켜. 어떤 나무 눈은 보송한 <em>털</em>로 덮여 있어.","steps":["비늘과 털"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P47(S,'art/47-s2.webp',X,Y,W,H,'m47c',.5);
    const g=grp(S,0);tx(g,X+W*.28,Y+H+52,"비늘로 덮인 눈",'v28','middle');tx(g,X+W*.72,Y+H+52,"털로 덮인 눈",'v28','middle');
    return ()=>U47(im,()=>show(g));}}],
 sum:{"lines":["나무는 겨울 전에 잎을 떨궈<br>몸속 물을 아낀다.","가지 끝 겨울눈 속에는<br>봄에 펼칠 잎과 꽃이 있다.","겨울눈은 비늘이나 털로<br>안을 지킨다."],"words":[["겨울눈","겨울을 나는<br>나무의 작은 봉오리"],["비늘","겨울눈을 겹겹이<br>덮은 조각"],["낙엽","나무에서<br>떨어진 잎"]]},
 end:{...{"q":"봄이 오면 겨울눈은 어떻게 될까?","a":"눈이 열리면서 속에 접혀 있던 잎과 꽃이 나와.","h":"어른과 산책할 때<br>나뭇가지 끝에서<br>겨울눈을 찾아 봐.","btn":"봄이 되면"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P47(S,'art/47-end.webp',X,Y,W,H,'m47d',.35);
   return ()=>U47(im);}}};
})();
