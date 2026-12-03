(()=>{ // 49. 고드름은 어떻게 자랄까 — v2 관측 노트
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/49-*.webp), 손으로 그린 도식은 뺌 */
const F49=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P49=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F49(S,id,x,y,w,h)},S);
const U49=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[49]={...{"day":"12월 4일","topic":"고드름","cat":"겨울 얼음","field":"과학","frame":"v2"},
 cover:{h:"고드름은<br>어떻게<br>자랄까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/49-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"처마 끝 고드름",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"녹은 물","h":"지붕 위 눈이<br>녹아 흘러내린다","b":"햇볕을 받으면 지붕 위 눈이 조금씩 녹아. 그런데 처마 밑 공기는 <em>0도보다 추워</em>.","steps":["햇볕 비추기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P49(S,'art/49-s0.webp',X,Y,W,H,'m49a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"처마 끝 · 녹은 물이 흘러내린다",'v28','middle');
    return ()=>U49(im,()=>show(g));}},
  {"k":"한 겹씩","h":"물이 겉을 타고<br>흐르며 얼어붙는다","b":"물이 고드름 겉을 <em>얇게</em> 타고 내려가. 내려가는 동안 조금씩 얼어서 고드름이 한 겹씩 길고 굵어져.","steps":["물 흘리기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P49(S,'art/49-s1.webp',X,Y,W,H,'m49b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"물이 겉을 타고 얼며 한 겹씩",'v28','middle');
    return ()=>U49(im,()=>show(g));}},
  {"k":"뾰족한 끝","h":"끝이 아래로 길게 자라<br>뾰족해진다","b":"고드름 끝은 뿌리보다 더 차가워. 그래서 물이 끝에서 얼며 아래로 <em>길게</em> 자라고, 뿌리는 조금만 굵어져.","steps":["자라기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P49(S,'art/49-s2.webp',X,Y,W,H,'m49c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"끝에서 얼며 아래로 길게",'v28','middle');
    return ()=>U49(im,()=>show(g));}}],
 sum:{"lines":["햇볕에 지붕 위 눈이 녹아<br>물이 흘러내린다.","물이 영하의 공기 속에서<br>고드름 겉을 타고 얼어붙는다.","끝이 아래로 길게 자라서<br>뾰족해진다."],"words":[["고드름","처마 끝 물이 얼어 길게 매달린 얼음"],["처마","지붕이 벽 바깥으로 나온 끝"],["영하","0도보다 낮은 온도"]]},
 end:{...{"q":"눈이 안 녹는 날에도 고드름이 자랄까?","a":"잘 안 자라. 녹은 물이 흘러야 자라.","h":"창밖 고드름을<br>아침과 저녁에<br>견줘 봐.","btn":"저녁 고드름"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P49(S,'art/49-end.webp',X,Y,W,H,'m49d',.35);
   return ()=>U49(im);}}};
})();
