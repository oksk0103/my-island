(()=>{ /* 46. 소금은 물에 녹으면 어디로 갈까 — 새 틀(v2): 관측 노트 */
/* v191: 색이 사물을 알려 주는 편이라 실제 색으로(부모가 2026-11-22 허락 — 물=파랑, 풀=초록, 얼음=얼음빛) */ const WA='#3F7FCF';const BG='#1B1745';
const cl=v=>Math.max(0,Math.min(1,v));
// 비커(선): 왼쪽 x, 위 top, 폭 w, 바닥 base. 물 높이 wy(보조색 면)
function beaker(p,x,top,w,base,wy){const g=el('g',{},p);const water=el('rect',{x:x+2,y:wy,width:w-4,height:base-wy-1,fill:WA},g);
 el('path',{d:`M${x-14},${top}H${x}V${base}H${x+w}V${top}H${x+w+14}`,fill:'none',stroke:W0,'stroke-width':2,'stroke-linejoin':'round'},g);return {g,water};}
const grain=(p,x,y,s,c=W0)=>el('rect',{x:x-s/2,y:y-s/2,width:s,height:s,fill:c},p);
const mv=(n,x,y)=>{n.setAttribute('x',x);n.setAttribute('y',y);};

const fea46=(S,id,x,y,w,h,b=28)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.3,y:y+b*1.3,width:w-b*2.6,height:h-b*2.6,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const pic46=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:fea46(S,id,x,y,w,h)},S);
const eq46=(p,x,y,pre,res,cls='v60',anc='start')=>{const t=tx(p,x,y,pre,cls,anc);const s=el('tspan',{fill:'#E9B872'},t);s.textContent=res;return t;};
const up46=(im,done)=>play(1200,e=>im.setAttribute('opacity',(.35+.65*e).toFixed(2)),done);
EPX[46]={day:'과학 15',topic:'소금물',cat:'녹는 것',field:'과학',frame:'v2',
 cover:{h:'소금은<br>물에 녹으면<br>어디로 갈까?',draw(S){
   /* v214: 생성 일러스트 */
   const P=el('g',{},S),cp=el('clipPath',{id:'c46'},el('defs',{},S));el('circle',{cx:1110,cy:400,r:182},cp);el('image',{href:'art/46-cover.webp',x:760,y:50,width:700,height:700,'clip-path':'url(#c46)'},P);
   tx(S,1110,640,'물에 들어간 소금','v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  /* v214: 매 수준 — 장면마다 생성 일러스트 한 장, 설명은 한 줄 */
  {k:'눈에 안 보이게',h:'소금은 작게<br>쪼개져 퍼진다',b:'소금은 녹으면 아주 <em>작게</em> 쪼개져 골고루 퍼져.',steps:['녹이기'],
   draw(S){const H=482,W=H*4/3,X=640+(864-W)/2,Y=176,im=pic46(S,'art/46-spread.webp',X,Y,W,H,'m46a',.5);
    const g=grp(S,0);tx(g,X+W*.29,Y+H+52,'녹이기 전','v28','middle');tx(g,X+W*.71,Y+H+52,'저은 뒤 · 안 보여','v28','middle');
    return ()=>up46(im,()=>show(g));}},
  {k:'무게는 그대로',h:'녹아도 무게는<br>그대로다',b:'소금은 안 보여도 물속에 <em>그대로</em> 있어.',steps:['달아 보기'],
   draw(S){const H=482,W=H*4/3,X=640+(864-W)/2,Y=176,im=pic46(S,'art/46-scale.webp',X,Y,W,H,'m46b',.5);
    const g=grp(S,0);eq46(g,X+W/2,Y+H+64,'물 100g + 소금 10g = ','110g','v28','middle');
    return ()=>up46(im,()=>show(g));}},
  {k:'다시 나타나는 소금',h:'물이 날아가면<br>소금이 다시 보인다',b:'바닷물을 말려 소금을 얻는 곳이 <em>염전</em>이야.',steps:['말리기'],
   draw(S){const H=482,W=H*4/3,X=640+(864-W)/2,Y=176,im=pic46(S,'art/46-saltpan.webp',X,Y,W,H,'m46c',.5);
    const g=grp(S,0);tx(g,X+W/2,Y+H+52,'염전 · 물이 날아가고 남은 소금','v28','middle');
    return ()=>up46(im,()=>show(g));}}],
 sum:{lines:['소금은 물에 녹으면 아주 작게<br>쪼개져 골고루 퍼진다.','녹아도 소금은 물속에 있어서<br>무게가 그대로다.','물이 날아가면<br>소금이 다시 나타난다.'],
  words:[['녹다','물에 섞여 눈에 안 보이게 되다'],['소금물','소금이 녹아 있는 물'],['염전','바닷물을 말려<br>소금을 얻는 곳']]},
 end:{q:'물에 소금을 끝없이 녹일 수 있을까?',a:'아니. 물 100g에는 36g쯤까지만 녹고, 넘치면 바닥에 그대로 쌓여.',h:'소금물 한 숟가락을<br>접시에 두고 며칠 뒤<br>들여다봐.',btn:'소금 더 넣기',
  draw(S){const im=pic46(S,'art/46-full.webp',1000,150,500,500,'m46d',.35);
   return ()=>up46(im);}}};
})();
