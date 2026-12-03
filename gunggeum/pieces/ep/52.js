(()=>{ // 52. 낮과 밤은 왜 생길까 — 자전, v2 관측 노트
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/52-*.webp), 손으로 그린 도식은 뺌 */
const F52=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P52=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F52(S,id,x,y,w,h)},S);
const U52=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[52]={...{"day":"12월 7일","topic":"자전","cat":"지구와 해","field":"과학","frame":"v2"},
 cover:{h:"낮과 밤은<br>왜 생길까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/52-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"해를 받는 지구",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"팽이처럼","h":"지구는 하루에<br>한 바퀴 돈다","b":"지구는 팽이처럼 제자리에서 빙글 돌아. 한 바퀴 도는 데 <em>24시간</em>, 바로 하루야.","steps":["한 바퀴 돌리기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P52(S,'art/52-s0.webp',X,Y,W,H,'m52a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"하루에 한 바퀴 · 24시간",'v28','middle');
    return ()=>U52(im,()=>show(g));}},
  {"k":"해를 보는 쪽","h":"해를 보는 쪽은 낮,<br>등진 쪽은 밤이다","b":"햇빛은 한쪽에서만 비춰. 지구의 <em>해를 보는 쪽</em>은 낮이고, 등진 쪽은 밤이야.","steps":["해 비추기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P52(S,'art/52-s1.webp',X,Y,W,H,'m52b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"해를 보는 쪽은 낮, 등진 쪽은 밤",'v28','middle');
    return ()=>U52(im,()=>show(g));}},
  {"k":"동쪽에서 뜨는 해","h":"지구가 돌아서 해가<br>동쪽에서 뜬다","b":"지구는 서쪽에서 <em>동쪽</em>으로 돌아. 그래서 해는 동쪽에서 떠서 서쪽으로 지는 것처럼 보여.","steps":["아침 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P52(S,'art/52-s2.webp',X,Y,W,H,'m52c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"해는 동쪽에서 뜬다",'v28','middle');
    return ()=>U52(im,()=>show(g));}}],
 sum:{"lines":["지구는 팽이처럼 돌고<br>한 바퀴에 24시간 걸린다.","해를 보는 쪽은 낮,<br>등진 쪽은 밤이다.","지구가 동쪽으로 돌아서 해는<br>동쪽에서 떠 서쪽으로 진다."],"words":[["자전","지구가 제자리에서 도는 것"],["하루","지구가 한 바퀴 도는 동안"],["동쪽","해가 뜨는 쪽"]]},
 end:{...{"q":"우리가 밤일 때, 지구 반대편은?","a":"낮이야. 그쪽이 해를 보고 있으니까.","h":"손전등과 공으로<br>낮과 밤을<br>만들어 봐.","btn":"불 비추기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P52(S,'art/52-end.webp',X,Y,W,H,'m52d',.35);
   return ()=>U52(im);}}};
})();
