(()=>{ // 51. 겨울 철새는 왜 우리나라에 올까 — 두루미·기러기, v2 관측 노트
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/51-*.webp), 손으로 그린 도식은 뺌 */
const F51=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P51=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F51(S,id,x,y,w,h)},S);
const U51=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[51]={...{"day":"12월 6일","topic":"겨울 철새","cat":"두루미 · 기러기","field":"과학","frame":"v2"},
 cover:{h:"겨울 철새는 왜<br>우리나라에 올까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/51-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"날아가는 두루미",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"여름 집","h":"여름엔 북쪽에서<br>새끼를 키운다","b":"두루미는 러시아와 중국 사이 <em>아무르강</em> 습지에서 새끼를 키워. 기러기도 먼 북쪽에서 여름을 나.","steps":["여름 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P51(S,'art/51-s0.webp',X,Y,W,H,'m51a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"여름 · 북쪽 습지에서 새끼 키우기",'v28','middle');
    return ()=>U51(im,()=>show(g));}},
  {"k":"먹이가 줄면","h":"겨울이 오면<br>남쪽으로 날아온다","b":"추워져서 먹을 것이 줄면 새들은 <em>남쪽</em>으로 내려가. 두루미와 기러기가 오는 곳이 우리나라야.","steps":["날아가기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P51(S,'art/51-s1.webp',X,Y,W,H,'m51b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"겨울이 오면 남쪽으로",'v28','middle');
    return ()=>U51(im,()=>show(g));}},
  {"k":"논과 강","h":"논의 낟알을 먹고<br>흐르는 물에서 잔다","b":"추수가 끝난 논에는 <em>떨어진 낟알</em>이 남아 있어. 밤에는 얕게 흐르는 물에 서서 쉬어.","steps":["논 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P51(S,'art/51-s2.webp',X,Y,W,H,'m51c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"추수 끝난 논의 떨어진 낟알",'v28','middle');
    return ()=>U51(im,()=>show(g));}}],
 sum:{"lines":["두루미와 기러기는 여름에<br>먼 북쪽에서 새끼를 키운다.","겨울이 와 먹이가 줄면<br>남쪽 우리나라로 날아온다.","논의 낟알을 먹고<br>흐르는 물에서 쉬며 겨울을 난다."],"words":[["철새","철 따라 사는 곳을 옮기는 새"],["낟알","곡식의 알 하나하나"],["습지","물이 고여 축축한 땅"]]},
 end:{...{"q":"봄이 오면 두루미는 어디로 갈까?","a":"다시 북쪽으로 가. 새끼를 키우러.","h":"창밖 겨울 하늘에서<br>줄지어 나는 새를<br>찾아봐.","btn":"봄 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P51(S,'art/51-end.webp',X,Y,W,H,'m51d',.35);
   return ()=>U51(im);}}};
})();
