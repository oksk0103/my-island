(()=>{ /* 100. 금세 — tools/ep-build.py 가 pieces/src/100.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F100=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P100=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F100(S,id,x,y,w,h)},S);
const U100=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[100]={...{"day": "12월 29일", "topic": "금세", "cat": "맞춤법", "field": "국어", "frame": "v2"},
 cover:{h:"금세일까,<br>금새일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/100-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"눈밭의 토끼",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "뜻", "h": "금세는<br>'지금 바로'다", "b": "눈이 펑펑 내리자 지붕에 눈이 <em>금세</em> 쌓였어. 금세는 '지금 바로'라는 뜻이야.", "steps": ["눈 내리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P100(S,'art/100-s0.webp',X,Y,W,H,'m100a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"금세 쌓인 지붕 위 눈",'v28','middle');
    return ()=>U100(im,()=>show(g));}},
  {...{"k": "본디 말", "h": "'금시에'가 줄어<br>금세가 된다", "b": "해가 나자 눈사람이 <em>금세</em> 녹았어. 금세는 '금시에'라는 말이 줄어든 거야.", "steps": ["해 띄우기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P100(S,'art/100-s1.webp',X,Y,W,H,'m100b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"금세 녹는 눈사람",'v28','middle');
    return ()=>U100(im,()=>show(g));}},
  {...{"k": "바른 글", "h": "'시에'가 줄어<br>'세'가 된다", "b": "'시에'가 줄면 '세'가 돼서 <em>금세</em>로 써. 토끼가 금세 언덕을 넘어갔네!", "steps": ["달려 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P100(S,'art/100-s2.webp',X,Y,W,H,'m100c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"금세 언덕을 넘는 토끼",'v28','middle');
    return ()=>U100(im,()=>show(g));}}],
 sum:{"lines": ["금세는 '지금 바로'라는<br>뜻이다.", "금세는 '금시에'가<br>줄어든 말이다.", "'시에'가 '세'로 줄어<br>금세라고 쓴다."], "words": [["금세", "지금 바로"], ["금시에", "줄기 전의 본디 말"], ["금새", "물건값을 이르는<br>다른 낱말"]]},
 end:{...{"q": "요새는 왜 '새'로 쓸까?", "a": "요새는 '요사이'가 줄어든 말이야. '사이'가 줄면 '새'가 되거든.", "h": "얼음 한 조각이<br>금세 녹는지<br>지켜봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P100(S,'art/100-end.webp',X,Y,W,H,'m100d',.3);
   return ()=>U100(im);}}};
})();
