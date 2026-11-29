(()=>{ /* 45. 얼음은 왜 물에 뜰까 — 새 틀(v2): 관측 노트 */
/* v191: 색이 사물을 알려 주는 편이라 실제 색으로(부모가 2026-11-22 허락 — 물=파랑, 풀=초록, 얼음=얼음빛) */ const WA='#3F7FCF',ICE='#DCEEFA';const BG='#1B1745';
const cl=v=>Math.max(0,Math.min(1,v));
const mv=(g,x,y)=>g.setAttribute('transform',`translate(${x},${y})`);
// 눈금 원통: 왼쪽 위(x,top), 폭 w, 칸 높이 u, 칸 수 n. 바닥 = top+n*u
function tube(p,x,base,w,u,n){const g=el('g',{},p);const top=base-n*u;
 el('path',{d:`M${x},${top-20}V${base}H${x+w}V${top-20}`,fill:'none',stroke:W0,'stroke-width':2},g);
 for(let i=1;i<=n;i++){const y=base-i*u;wl(g,x,y,x+(i%5===0?30:16),y,i%5===0?W0:W0m);if(i%5===0)tx(g,x-14,y+8,String(i),'v22m','end');}
 return g;}

const fea45=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const pic45=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:fea45(S,id,x,y,w,h)},S);
const up45=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[45]={day:'과학 14',topic:'얼음',cat:'물의 변신',field:'과학',frame:'v2',
 cover:{h:'얼음은 왜<br>물에<br>뜰까?',draw(S){
   /* v206: 생성 일러스트 */
   const P=el('g',{},S);el('image',{href:'art/45-iceberg.webp',x:860,y:150,width:500,height:500},P);
   tx(S,1110,712,'바다에 뜬 얼음산','v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  /* v213: 매 수준 — 장면마다 생성 일러스트 한 장, 설명은 한 줄 */
  {k:'얼면 커진다',h:'물은 얼면<br>몸집이 커진다',b:'물을 얼리면 <em>몸집</em>이 커져.',steps:['얼리기'],
   draw(S){const H=482,W=H*4/3,X=640+(864-W)/2,Y=176,im=pic45(S,'art/45-jars.webp',X,Y,W,H,'m45a',.5);
    const g=grp(S,0);tx(g,X+W*.31,Y+H+52,'물','v28','middle');tx(g,X+W*.69,Y+H+52,'얼음 · 더 높아','v28','middle');
    return ()=>up45(im,()=>show(g));}},
  {k:'틈 많은 얼음',h:'얼음 속에는<br>빈틈이 많다',b:'얼 때 물 알갱이가 줄을 맞춰 서서 <em>빈틈</em>이 생겨.',steps:['얼리기'],
   draw(S){const W=482,X=640+(864-W)/2,Y=176,im=pic45(S,'art/45-lattice.webp',X,Y,W,W,'m45b',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+W+52,'크게 키워 본 얼음 속','v28','middle');
    return ()=>up45(im,()=>show(g));}},
  {k:'가벼우니 뜬다',h:'얼음은 물보다<br>가벼워서 뜬다',b:'얼음은 뜨지만 <em>대부분</em>은 물속에 잠겨.',steps:['얼음 넣기'],
   draw(S){const H=482,W=H*4/3,X=640+(864-W)/2,Y=176,im=pic45(S,'art/45-berg.webp',X,Y,W,H,'m45c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,'물 위는 조금, 물속은 많이','v28','middle');
    return ()=>up45(im,()=>show(g));}}],
 sum:{lines:['물은 얼면 몸집이 커진다.','얼음 속에는 빈틈이 많아서<br>물보다 가볍다.','그래서 얼음은 뜨고,<br>대부분은 물속에 잠긴다.'],
  words:[['얼음','물이 얼어서 굳은 것'],['빙산','바다에 떠다니는<br>아주 큰 얼음덩이'],['빈틈','사이가 벌어져<br>비어 있는 자리']]},
 end:{q:'겨울 호수는 왜 위에서부터 얼까?',a:'얼음이 물보다 가벼워서 위로 뜨니까. 물고기는 그 아래 물에서 겨울을 나.',h:'컵에 얼음을 띄우고<br>물 위로 얼마나<br>나오는지 봐.',btn:'호수 얼리기',
  draw(S){const W=760,H=570,X=744,Y=150,im=pic45(S,'art/45-lake.webp',X,Y,W,H,'m45d',.35);
   return ()=>up45(im);}}};
})();
