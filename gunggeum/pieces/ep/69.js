(()=>{ /* 69. 양파와 눈물 — tools/ep-build.py 가 pieces/src/69.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F69=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P69=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F69(S,id,x,y,w,h)},S);
const U69=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[69]={...{"day": "12월 27일", "topic": "양파와 눈물", "cat": "먹을거리", "field": "과학", "frame": "v2"},
 cover:{h:"양파를 썰면<br>왜 눈물이<br>날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/69-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"동그란 양파",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "양파 속", "h": "썰면 작은 방들이<br>터져 버린다", "b": "양파는 <em>세포</em>라는 아주 작은 방들로 되어 있어. 칼로 썰면 그 방들이 잘려서 터져.", "steps": ["썰어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P69(S,'art/69-s0.webp',X,Y,W,H,'m69a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"잘린 자리에서 터진 세포들",'v28','middle');
    return ()=>U69(im,()=>show(g));}},
  {...{"k": "따가운 기체", "h": "섞이면서 따가운<br>기체가 생긴다", "b": "방 속에 따로 있던 것들이 섞여 따가운 <em>기체</em>가 생겨. 금세 공기 속으로 퍼져 눈에 닿아.", "steps": ["퍼뜨려 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P69(S,'art/69-s1.webp',X,Y,W,H,'m69b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"썬 양파에서 피어오르는 기체",'v28','middle');
    return ()=>U69(im,()=>show(g));}},
  {...{"k": "눈물", "h": "눈물이 흘러나와<br>씻어 내려 한다", "b": "기체가 눈의 물기와 만나면 눈이 따가워져. 눈은 그걸 씻어 내려고 <em>눈물</em>을 내보내.", "steps": ["씻어 내기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P69(S,'art/69-s2.webp',X,Y,W,H,'m69c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"기체를 씻어 내는 눈물방울",'v28','middle');
    return ()=>U69(im,()=>show(g));}}],
 sum:{"lines": ["양파를 썰면 작은<br>세포들이 터진다.", "세포 속 것들이 섞여<br>따가운 기체가 생긴다.", "눈은 눈물을 내어<br>기체를 씻어 낸다."], "words": [["세포", "생물의 몸을 이루는 작은 방"], ["기체", "공기처럼 퍼져 떠다니는 것"], ["눈물", "눈을 적시고 씻어 주는 물"]]},
 end:{...{"q": "양파를 차갑게 하면 덜 따가울까?", "a": "덜 따가울 수 있대. 차가우면 따가운 기체가 덜 날아오른다고 봐.", "h": "썰지 않은<br>양파 냄새를<br>맡아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P69(S,'art/69-end.webp',X,Y,W,H,'m69d',.3);
   return ()=>U69(im);}}};
})();
