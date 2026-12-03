(()=>{ /* 48. 서리는 어떻게 생길까 — 새 틀(v2): 관측 노트 */
/* v191: 색이 사물을 알려 주는 편이라 실제 색으로(부모가 2026-11-22 허락 — 물=파랑, 풀=초록, 얼음=얼음빛) */ const fea48=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const pic48=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:fea48(S,id,x,y,w,h)},S);
const up48=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[48]={day:'과학 17',topic:'서리',cat:'날씨',field:'과학',frame:'v2',
 cover:{h:'서리는<br>어떻게<br>생길까?',draw(S){
   /* v206: 생성 일러스트 */
   const P=el('g',{},S);el('image',{href:'art/48-frost.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,'서리 내린 아침','v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  /* v213 수준으로 다시(2026-12-03): 장면마다 생성 일러스트 한 장, 설명은 한 줄 — 손으로 그린 풀잎·렌즈 도식은 뺌 */
  {k:'맑은 밤',h:'맑은 밤에는<br>땅이 차갑게 식는다',b:'구름 없는 밤엔 땅의 열이 하늘로 빠져나가, 풀잎이 <em>공기보다 더</em> 차가워져.',steps:['밤이 깊어지면'],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=pic48(S,'art/48-night.webp',X,Y,W,H,'m48a',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,'열이 하늘로 빠져나간다','v28','middle');
    return ()=>up48(im,()=>show(g));}},
  {k:'얼음으로 바로',h:'물기가 바로<br>얼음이 되어 붙는다',b:'차가운 풀잎에 닿은 <em>물기</em>가 물방울을 건너뛰고 바로 <em>얼음 바늘</em>이 돼.',steps:['물기 닿기'],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=pic48(S,'art/48-needle.webp',X,Y,W,H,'m48b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,'풀잎 끝을 크게 · 얼음 바늘','v28','middle');
    return ()=>up48(im,()=>show(g));}},
  {k:'이슬과 서리',h:'0도 위면 이슬,<br>아래면 서리',b:'따뜻하면 물방울 <em>이슬</em>, 0도 아래면 하얀 <em>서리</em>가 앉아.',steps:['비교하기'],
   draw(S){const H=482,W=H*1200/896,X=640+(864-W)/2,Y=176,im=pic48(S,'art/48-dewfrost.webp',X,Y,W,H,'m48c',.5);
    const g=grp(S,0);tx(g,X+W*.27,Y+H+52,'0도 위 · 이슬','v28','middle');tx(g,X+W*.73,Y+H+52,'0도 아래 · 서리','v28','middle');
    return ()=>up48(im,()=>show(g));}}],
 sum:{lines:['맑고 바람 없는 밤엔<br>땅과 풀잎이 차갑게 식는다.','0도 아래 풀잎에 닿은 물기가<br>바로 얼음으로 붙는다.','0도 위면 이슬,<br>0도 아래면 서리가 된다.'],
  words:[['서리','땅이나 풀잎에 하얗게<br>얼어붙은 얼음 가루'],['이슬','풀잎에 맺힌 물방울'],['수증기','물이 날아올라<br>눈에 안 보이게 된 것']]},
 end:{q:'구름 낀 밤에는 왜 서리가 잘 안 생길까?',a:'구름이 이불처럼 덮어 줘서 땅이 덜 식으니까.',h:'추운 아침 창밖<br>풀잎이나 차 지붕에<br>서리가 있나 봐.',btn:'구름 덮기',
  draw(S){const W=760,H=W*896/1200,X=744,Y=150,im=pic48(S,'art/48-cloud.webp',X,Y,W,H,'m48d',.35);
   return ()=>up48(im);}}};
})();
