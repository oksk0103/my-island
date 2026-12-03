(()=>{ // 53. 별은 왜 반짝일까 — v2 관측 노트
/* 2026-12-03: 매 수준(v213)으로 다시 — 장면마다 생성 일러스트 한 장(pieces/art/53-*.webp), 손으로 그린 도식은 뺌 */
const F53=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P53=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F53(S,id,x,y,w,h)},S);
const U53=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[53]={...{"day":"12월 8일","topic":"별의 반짝임","cat":"밤하늘","field":"과학","frame":"v2"},
 cover:{h:"별은 왜<br>반짝일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/53-cover.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,"반짝이는 별",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {"k":"점 하나","h":"별은 너무 멀어서<br>점 하나로 보인다","b":"별은 아주아주 멀리 있어서 작은 <em>점 하나</em>로 보여. 그 작은 빛이 가는 줄기로 우리에게 와.","steps":["빛 보내기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P53(S,'art/53-s0.webp',X,Y,W,H,'m53a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"아주 멀리서 온 점 하나의 빛",'v28','middle');
    return ()=>U53(im,()=>show(g));}},
  {"k":"흔들리는 공기","h":"공기가 흔들려서<br>별빛이 흔들린다","b":"공기는 따뜻한 곳과 찬 곳이 뒤섞여 늘 흔들려. 그 사이를 지나는 별빛이 <em>이리저리 꺾여</em> 눈에 들어왔다 말았다 해.","steps":["공기 흔들기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P53(S,'art/53-s1.webp',X,Y,W,H,'m53b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"흔들리는 공기를 지나며 꺾이는 별빛",'v28','middle');
    return ()=>U53(im,()=>show(g));}},
  {"k":"낮은 하늘","h":"낮은 하늘의 별은<br>더 많이 반짝인다","b":"땅 가까이 낮게 뜬 별의 빛은 공기 속을 <em>더 길게</em> 지나와. 그래서 더 많이 흔들려 반짝여.","steps":["견줘 보기"],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=P53(S,'art/53-s2.webp',X,Y,W,H,'m53c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,"낮게 뜬 별일수록 더 반짝",'v28','middle');
    return ()=>U53(im,()=>show(g));}}],
 sum:{"lines":["별은 아주 멀어서<br>점 하나로 보인다.","흔들리는 공기가 별빛을 이리저리<br>꺾어 반짝이는 것처럼 보인다.","낮은 하늘의 별은 공기를 길게<br>지나와 더 많이 반짝인다."],"words":[["반짝임","빛이 켜졌다 꺼졌다 하는 듯 보이는 것"],["공기층","지구를 둘러싼 공기"],["행성","해 둘레를 도는 큰 둥근 천체. 지구도 그중 하나"]]},
 end:{...{"q":"행성은 별보다 덜 반짝여. 왜 그럴까?","a":"가까워서 점이 아니라 작은 원으로 보이거든.","h":"창밖 높은 별과<br>낮은 별의 반짝임을<br>견줘 봐.","btn":"견줘 보기"},
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=P53(S,'art/53-end.webp',X,Y,W,H,'m53d',.35);
   return ()=>U53(im);}}};
})();
