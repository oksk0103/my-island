(()=>{ /* 116. 김칫독과 김장 — tools/ep-build.py 가 pieces/src/116.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F116=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P116=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F116(S,id,x,y,w,h)},S);
const U116=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[116]={...{"day": "1월 13일", "topic": "김칫독과 김장", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"김칫독은<br>왜 땅에<br>묻었을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/116-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"커다란 김칫독",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "김장", "h": "겨울 앞두고<br>김장을 한다", "b": "<em>김장</em>은 겨우내 먹을 김치를 한꺼번에 담그는 일이야. 입동 무렵 추워지면 서둘러 담갔어.", "steps": ["배추 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P116(S,'art/116-s0.webp',X,Y,W,H,'m116a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"김장을 기다리는 배추와 무",'v28','middle');
    return ()=>U116(im,()=>show(g));}},
  {...{"k": "김칫독", "h": "김칫독을<br>땅에 묻는다", "b": "담근 김치는 <em>김칫독</em>에 넣어 땅에 묻었어. 뚜껑이 땅에 닿지 않을 만큼 구덩이를 팠지.", "steps": ["독 묻기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P116(S,'art/116-s1.webp',X,Y,W,H,'m116b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"땅에 묻은 김칫독",'v28','middle');
    return ()=>U116(im,()=>show(g));}},
  {...{"k": "땅속", "h": "땅속은 온도가<br>덜 바뀐다", "b": "땅속은 바깥보다 온도가 덜 오르내려. 김치는 얼지 않고 <em>서늘한</em> 땅속에서 천천히 익었지.", "steps": ["땅속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P116(S,'art/116-s2.webp',X,Y,W,H,'m116c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈 아래 땅속의 김칫독",'v28','middle');
    return ()=>U116(im,()=>show(g));}}],
 sum:{"lines": ["김장은 겨우내 먹을<br>김치를 담그는 일이다.", "담근 김치는 김칫독에<br>넣어 땅에 묻었다.", "땅속은 온도가 덜 바뀌어<br>김치가 맛있게 익었다."], "words": [["김장", "겨우내 먹을 김치를<br>한꺼번에 담그는 일"], ["김칫독", "김치를 담는<br>큰 항아리"], ["겨우내", "겨울 동안 내내"]]},
 end:{...{"q": "김칫독 위에 지은 작은 집은?", "a": "김치광이야. 지붕에 짚을 엮어 얹고, 찬바람이 바로 들지 않게 문을 냈어.", "h": "우리 집 김치는<br>어디에 두는지<br>찾아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P116(S,'art/116-end.webp',X,Y,W,H,'m116d',.3);
   return ()=>U116(im);}}};
})();
