(()=>{ /* 54. 겨울 별자리 오리온 — v2 관측 노트(별 지도) */
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/54-*.webp), 손으로 그린 도식은 뺌 */
const F54=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P54=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F54(S,id,x,y,w,h)},S);
const U54=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[54]={...{"day":"12월 9일","topic":"오리온자리","cat":"겨울 별자리","field":"과학","frame":"v2"},
 cover:{h:"겨울 밤하늘의<br>오리온은<br>어디 있을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/54-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"나란히 선 세 별",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"나란히 선 세 별","h":"세 별이<br>한 줄로 서 있다","b":"오리온자리 가운데에 밝기가 비슷한 별 <em>세 개</em>가 거의 한 줄로 서 있어. 이 세 별을 <em>삼태성</em>이라고도 해.","steps":["세 별 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P54(S,'art/54-s0.webp',X,Y,W,H,'m54a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"거의 한 줄로 선 세 별 · 삼태성",'v28','middle');
    return ()=>U54(im,()=>show(g));}},
  {"k":"별의 빛깔","h":"별마다<br>빛깔이 다르다","b":"어깨의 <em>베텔게우스</em>는 붉은빛, 발의 리겔은 푸른빛이야. 푸른빛 별이 붉은빛 별보다 훨씬 더 뜨거워.","steps":["빛깔 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P54(S,'art/54-s1.webp',X,Y,W,H,'m54b',.5);
    const g=grp(S,0);tx(g,X+W*.28,Y+H+52,"베텔게우스 · 붉은빛",'v28','middle');tx(g,X+W*.72,Y+H+52,"리겔 · 푸른빛",'v28','middle');
    return ()=>U54(im,()=>show(g));}},
  {"k":"겨울의 대삼각형","h":"세 별을 이으면<br>큰 삼각형","b":"베텔게우스, 시리우스, 프로키온을 이으면 <em>겨울의 대삼각형</em>이야. 겨울 별자리를 찾는 길잡이가 돼.","steps":["삼각형 잇기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P54(S,'art/54-s2.webp',X,Y,W,H,'m54c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"겨울의 대삼각형",'v28','middle');
    return ()=>U54(im,()=>show(g));}}],
 sum:{"lines":["오리온자리 가운데엔<br>세 별이 나란히 있다.","베텔게우스는 붉은빛,<br>리겔은 푸른빛 별이다.","세 별을 이으면<br>겨울의 대삼각형이 된다."],"words":[["별자리","밝은 별들을 이어 이름을 붙인 것"],["삼태성","오리온 가운데 나란히 선 세 별"],["대삼각형","겨울 별자리를 찾는 큰 세모"]]},
 end:{...{"q":"베텔게우스와 리겔 중 더 뜨거운 별은?","a":"리겔. 푸른빛 별이 붉은빛 별보다 더 뜨거워.","h":"맑은 저녁, 어른과<br>창밖에서 나란히 선<br>세 별을 찾아봐.","btn":"리겔 찾기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P54(S,'art/54-end.webp',X,Y,W,H,'m54d',.35);
   return ()=>U54(im);}}};
})();
