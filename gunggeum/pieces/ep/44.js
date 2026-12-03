(()=>{ /* 44. 자석 — 새 틀(v2): 관측 노트 */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/44-*.webp), 손으로 그린 도식은 뺌 */
const F44=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P44=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F44(S,id,x,y,w,h)},S);
const U44=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[44]={...{"day":"과학 13","topic":"자석","cat":"끌어당기는 힘","field":"과학","frame":"v2"},
 cover:{h:"자석은 왜<br>쇠에<br>붙을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/44-magnet.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"말굽자석과 쇠못",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"붙는 것","h":"자석은 쇠를<br>끌어당긴다","b":"자석은 <em>쇠</em>로 된 클립이나 못을 끌어당겨. 나무 막대는 자석을 대 봐도 꼼짝 안 해.","steps":["자석 내리기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P44(S,'art/44-s0.webp',X,Y,W,H,'m44a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"쇠는 붙고 나무는 안 붙는다",'v28','middle');
    return ()=>U44(im,()=>show(g));}},
  {"k":"쇠 속 작은 자석","h":"쇠 속 작은 자석들이<br>한 줄로 선다","b":"쇠 속에는 아주 작은 자석들이 <em>제멋대로</em> 놓여 있어. 자석이 다가오면 모두 <em>한 방향</em>으로 돌아서 끌려가.","steps":["자석 다가가기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P44(S,'art/44-s1.webp',X,Y,W,H,'m44b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"제멋대로이던 작은 자석들이 한 방향으로",'v28','middle');
    return ()=>U44(im,()=>show(g));}},
  {"k":"N극과 S극","h":"다른 극은 당기고<br>같은 극은 민다","b":"자석의 두 끝은 <em>N극</em>과 <em>S극</em>이야. N과 S는 서로 당기고, N과 N은 서로 밀어내.","steps":["N과 S, N과 N"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P44(S,'art/44-s2.webp',X,Y,W,H,'m44c',.5);
    const g=grp(S,0);tx(g,X+W*.28,Y+H+52,"다른 극 · 당긴다",'v28','middle');tx(g,X+W*.72,Y+H+52,"같은 극 · 민다",'v28','middle');
    return ()=>U44(im,()=>show(g));}}],
 sum:{"lines":["자석은 쇠를 끌어당긴다.","자석이 다가오면 쇠 속 작은<br>자석들이 한 방향으로 선다.","다른 극은 당기고<br>같은 극은 밀어낸다."],"words":[["자석","쇠를 끌어당기는 물체"],["극","자석의 두 끝. N극과 S극"],["나침반","빙글 도는 바늘 자석으로<br>방향을 찾는 도구"]]},
 end:{...{"q":"나침반 바늘은 왜 늘 북쪽을 가리킬까?","a":"지구가 커다란 자석이라서 바늘 자석이 그쪽으로 돌아서.","h":"냉장고 자석을 숟가락,<br>냄비, 문손잡이에<br>대 봐.","btn":"바늘 놓기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P44(S,'art/44-end.webp',X,Y,W,H,'m44d',.35);
   return ()=>U44(im);}}};
})();
