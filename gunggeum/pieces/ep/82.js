(()=>{ /* 82. 낙타 혹 — tools/ep-build.py 가 pieces/src/82.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F82=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P82=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F82(S,id,x,y,w,h)},S);
const U82=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[82]={...{"day": "1월 9일", "topic": "낙타 혹", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"낙타 혹에는<br>뭐가<br>들었을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/82-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"사막의 낙타",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "물 마시기", "h": "물을 한 번에<br>엄청 많이 마신다", "b": "낙타는 물을 한 번에 <em>145리터</em>까지 마셔. 그런데 그 물은 혹에 담아 두지 않아.", "steps": ["물 마시기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P82(S,'art/82-s0.webp',X,Y,W,H,'m82a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"오아시스에서 물 마시는 낙타",'v28','middle');
    return ()=>U82(im,()=>show(g));}},
  {...{"k": "처진 혹", "h": "먹이가 모자라면<br>혹이 처진다", "b": "먹을 게 모자라면 혹이 작아져 한쪽으로 <em>털썩</em> 기울어. 잘 먹고 쉬면 다시 우뚝 서.", "steps": ["며칠 지나기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P82(S,'art/82-s1.webp',X,Y,W,H,'m82b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"꼿꼿한 혹과 처진 혹",'v28','middle');
    return ()=>U82(im,()=>show(g));}},
  {...{"k": "혹 속", "h": "혹 속에는<br>지방이 들었다", "b": "<em>지방</em>은 몸에 모아 둔 기름 같은 영양분이야. 먹을 게 없을 때 이걸 꺼내 힘으로 써.", "steps": ["혹 속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P82(S,'art/82-s2.webp',X,Y,W,H,'m82c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"지방이 가득한 혹 속",'v28','middle');
    return ()=>U82(im,()=>show(g));}}],
 sum:{"lines": ["낙타는 물을 한 번에<br>아주 많이 마신다.", "먹을 게 모자라면<br>혹이 작아져 처진다.", "혹에는 힘으로 쓸<br>지방이 들어 있다."], "words": [["혹", "낙타 등에 솟은<br>둥근 덩어리"], ["지방", "몸에 모아 둔<br>기름 같은 영양분"], ["쌍봉낙타", "혹이 두 개인 낙타"]]},
 end:{...{"q": "지방을 왜 혹에만 모아 둘까?", "a": "혹에 모아 두면 몸의 열을 내보내기 쉽거든. 그래서 더운 사막에서 잘 견뎌.", "h": "베개를 등에 얹고<br>낙타처럼 천천히<br>걸어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P82(S,'art/82-end.webp',X,Y,W,H,'m82d',.3);
   return ()=>U82(im);}}};
})();
