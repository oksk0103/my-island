(()=>{ /* 80. 배가 뜨는 까닭 — tools/ep-build.py 가 pieces/src/80.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F80=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P80=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F80(S,id,x,y,w,h)},S);
const U80=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[80]={...{"day": "1월 7일", "topic": "배가 뜨는 까닭", "cat": "힘", "field": "과학", "frame": "v2"},
 cover:{h:"무거운 배는<br>왜 물에<br>뜰까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/80-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"커다란 짐배",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "밀려난 물", "h": "배가 물을<br>옆으로 밀어낸다", "b": "배가 물에 들어가면 그 자리의 물이 비켜나야 해. 그래서 물높이가 <em>올라가</em>.", "steps": ["배 띄우기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P80(S,'art/80-s0.webp',X,Y,W,H,'m80a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"배가 밀어내 높아진 물",'v28','middle');
    return ()=>U80(im,()=>show(g));}},
  {...{"k": "떠받치는 물", "h": "밀어낸 물 무게만큼<br>물이 떠받친다", "b": "물은 배를 위로 떠받쳐. 그 힘은 배가 밀어낸 물의 <em>무게</em>와 똑같아.", "steps": ["무게 견주기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P80(S,'art/80-s1.webp',X,Y,W,H,'m80b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"아래에서 배를 받치는 물",'v28','middle');
    return ()=>U80(im,()=>show(g));}},
  {...{"k": "속이 빈 배", "h": "속이 빈 큰 모양이<br>배를 띄운다", "b": "쇠 덩어리는 같은 크기 물보다 무거워. 배는 속에 <em>공기</em>가 많아 같은 크기 물보다 가벼워.", "steps": ["속 들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P80(S,'art/80-s2.webp',X,Y,W,H,'m80c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"가라앉은 쇠와 속이 빈 배",'v28','middle');
    return ()=>U80(im,()=>show(g));}}],
 sum:{"lines": ["배가 물에 들어가면<br>물을 밀어낸다.", "밀어낸 물 무게만큼<br>물이 배를 떠받친다.", "속이 빈 배는 같은 크기의<br>물보다 가볍다."], "words": [["밀어내다", "있던 자리에서 비키게 하다"], ["떠받치다", "아래에서 위로 받쳐 올리다"], ["공기", "배 속 빈 곳을<br>채운 것"]]},
 end:{...{"q": "짐을 실은 배는 어떻게 될까?", "a": "물에 더 깊이 잠겨. 무거워진 만큼 물을 더 밀어내야 뜨거든.", "h": "찰흙 공과<br>찰흙 배를<br>물에 띄워 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P80(S,'art/80-end.webp',X,Y,W,H,'m80d',.3);
   return ()=>U80(im);}}};
})();
