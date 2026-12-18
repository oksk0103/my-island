(()=>{ /* 94. 왠지와 웬일 — tools/ep-build.py 가 pieces/src/94.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F94=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P94=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F94(S,id,x,y,w,h)},S);
const U94=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[94]={...{"day": "12월 23일", "topic": "왠지와 웬일", "cat": "맞춤법", "field": "국어", "frame": "v2"},
 cover:{h:"‘왠지’와<br>‘웬일’은<br>뭐가 다를까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/94-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"갸웃하는 강아지",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "왠지", "h": "‘왠지’는<br>‘왜인지’다", "b": "<em>왠지</em>는 ‘왜인지’가 줄어든 말이야. 까닭을 잘 모를 때 써. “첫눈이 오니까 왠지 설레.”", "steps": ["줄여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P94(S,'art/94-s0.webp',X,Y,W,H,'m94a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"첫눈을 보며 왠지 설레는 강아지",'v28','middle');
    return ()=>U94(im,()=>show(g));}},
  {...{"k": "웬", "h": "‘웬’은<br>‘어찌 된’이다", "b": "<em>웬</em>은 ‘어찌 된’, ‘어떠한’이라는 뜻으로 뒷말을 꾸며. “마당에 웬 눈사람이지?”", "steps": ["꾸며 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P94(S,'art/94-s1.webp',X,Y,W,H,'m94b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"마당에 나타난 웬 눈사람",'v28','middle');
    return ()=>U94(im,()=>show(g));}},
  {...{"k": "가려 쓰기", "h": "‘왜인지’로<br>바꿔 보면 안다", "b": "‘왜인지’로 바꿔서 말이 되면 <em>왠지</em>, 안 되면 <em>웬</em>이야. “고양이가 웬일로 일찍 깼네.”", "steps": ["바꿔 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P94(S,'art/94-s2.webp',X,Y,W,H,'m94c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"웬일로 일찍 일어난 고양이",'v28','middle');
    return ()=>U94(im,()=>show(g));}}],
 sum:{"lines": ["‘왠지’는 ‘왜인지’가<br>줄어든 말이다.", "‘웬’은 ‘어찌 된’이라는<br>뜻으로 뒷말을 꾸민다.", "‘왜인지’로 바꿔 보면<br>둘을 가려 쓸 수 있다."], "words": [["왠지", "왜 그런지 모르게"], ["웬", "어찌 된, 어떠한"], ["웬일", "어찌 된 일"]]},
 end:{...{"q": "‘웬만하면’은 ‘왠’일까, ‘웬’일까?", "a": "‘웬’이야. 웬만하다도 ‘웬’으로 적거든.", "h": "오늘 왠지<br>좋았던 일을<br>말해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P94(S,'art/94-end.webp',X,Y,W,H,'m94d',.3);
   return ()=>U94(im);}}};
})();
