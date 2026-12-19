(()=>{ /* 75. 아가미 — tools/ep-build.py 가 pieces/src/75.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F75=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P75=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F75(S,id,x,y,w,h)},S);
const U75=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[75]={...{"day": "1월 2일", "topic": "아가미", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"물속 물고기는<br>어떻게<br>숨 쉴까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/75-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"헤엄치는 금붕어",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "물속 산소", "h": "물에도 산소가<br>녹아 있다", "b": "물에는 <em>산소</em>가 조금 녹아 있어. 물고기는 이 산소로 숨을 쉬어.", "steps": ["물속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P75(S,'art/75-s0.webp',X,Y,W,H,'m75a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"햇살 비치는 맑은 물속",'v28','middle');
    return ()=>U75(im,()=>show(g));}},
  {...{"k": "물길", "h": "입으로 들어간 물이<br>아가미로 나간다", "b": "물고기는 입으로 물을 꿀꺽 들이켜. 그 물은 머리 옆 <em>아가미</em>를 지나 밖으로 나가.", "steps": ["물 마시기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P75(S,'art/75-s1.webp',X,Y,W,H,'m75b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"입으로 들어와 아가미로 나가는 물",'v28','middle');
    return ()=>U75(im,()=>show(g));}},
  {...{"k": "아가미 속", "h": "아가미가 산소를<br>핏줄로 옮긴다", "b": "아가미엔 가는 실이 빽빽하고 실마다 <em>핏줄</em>이 가득해. 물속 산소가 핏줄로 쏙 들어가.", "steps": ["아가미 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P75(S,'art/75-s2.webp',X,Y,W,H,'m75c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"빨간 실이 겹겹인 아가미",'v28','middle');
    return ()=>U75(im,()=>show(g));}}],
 sum:{"lines": ["물속에는 산소가<br>조금 녹아 있다.", "입으로 들어간 물이<br>아가미로 나간다.", "아가미가 물속 산소를<br>핏줄로 옮긴다."], "words": [["아가미", "물고기가 숨 쉬는 곳"], ["아가미 뚜껑", "아가미를 덮어 지키는<br>단단한 판"], ["핏줄", "피가 지나가는 가는 길"]]},
 end:{...{"q": "돌고래도 아가미로 숨 쉴까?", "a": "돌고래는 아가미 대신 허파로 숨 쉬어. 그래서 자주 물 위로 올라와.", "h": "어항 물고기의<br>입과 아가미를<br>번갈아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P75(S,'art/75-end.webp',X,Y,W,H,'m75d',.3);
   return ()=>U75(im);}}};
})();
