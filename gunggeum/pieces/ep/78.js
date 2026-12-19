(()=>{ /* 78. 딸꾹질 — tools/ep-build.py 가 pieces/src/78.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F78=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P78=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F78(S,id,x,y,w,h)},S);
const U78=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[78]={...{"day": "1월 5일", "topic": "딸꾹질", "cat": "우리 몸", "field": "과학", "frame": "v2"},
 cover:{h:"딸꾹질은<br>왜 날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/78-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"딸꾹 햄스터",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "가로막", "h": "폐 아래에<br>가로막이 있다", "b": "폐 바로 아래에 둥근 지붕 같은 근육이 있어. 가슴과 배를 가로로 막아서 <em>가로막</em>이라 해.", "steps": ["몸속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P78(S,'art/78-s0.webp',X,Y,W,H,'m78a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"폐 아래 둥근 가로막",'v28','middle');
    return ()=>U78(im,()=>show(g));}},
  {...{"k": "움찔!", "h": "가로막이 갑자기<br>움찔 당겨진다", "b": "가로막은 숨 쉴 때 쓰는 가장 중요한 근육이야. 가끔 저절로 <em>움찔</em> 당겨지면 숨이 훅 들어와.", "steps": ["움찔하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P78(S,'art/78-s1.webp',X,Y,W,H,'m78b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"움찔한 가로막과 훅 들어온 숨",'v28','middle');
    return ()=>U78(im,()=>show(g));}},
  {...{"k": "딸꾹 소리", "h": "목이 탁 닫혀<br>딸꾹 소리가 난다", "b": "들어오던 숨을 목 안의 <em>성대</em>가 갑자기 탁 막아. 그 순간 딸꾹 하는 소리가 나는 거야.", "steps": ["딸꾹 듣기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P78(S,'art/78-s2.webp',X,Y,W,H,'m78c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"딸꾹! 깜짝 놀란 햄스터",'v28','middle');
    return ()=>U78(im,()=>show(g));}}],
 sum:{"lines": ["폐 아래에 둥근<br>가로막이 있다.", "가로막이 저절로<br>움찔 당겨진다.", "성대가 탁 닫히며<br>딸꾹 소리가 난다."], "words": [["가로막", "가슴과 배 사이의<br>숨 쉬는 근육"], ["성대", "목 안에서 열리고<br>닫히는 곳"], ["딸꾹질", "가로막이 저절로<br>움찔하는 것"]]},
 end:{...{"q": "동물도 딸꾹질을 할까?", "a": "응, 여러 동물에게서 딸꾹질이 보인대. 엄마 배 속 아기도 딸꾹질을 해.", "h": "숨을 크게 쉬며<br>배가 움직이는 걸<br>느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P78(S,'art/78-end.webp',X,Y,W,H,'m78d',.3);
   return ()=>U78(im);}}};
})();
