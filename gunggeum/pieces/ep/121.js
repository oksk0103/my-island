(()=>{ /* 121. 안녕 — tools/ep-build.py 가 pieces/src/121.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F121=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P121=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F121(S,id,x,y,w,h)},S);
const U121=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[121]={...{"day": "1월 18일", "topic": "안녕", "cat": "말의 유래", "field": "국어", "frame": "v2"},
 cover:{h:"'안녕'은<br>무슨 뜻일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/121-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"인사하는 참새",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "한자말", "h": "안녕은<br>한자로 된 말이다", "b": "안녕은 한자 두 글자 <em>安寧</em>으로 써. 앞 글자는 편안할 안, 뒤 글자는 편안할 녕이야.", "steps": ["글자 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P121(S,'art/121-s0.webp',X,Y,W,H,'m121a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"붓과 벼루, 하얀 한지",'v28','middle');
    return ()=>U121(im,()=>show(g));}},
  {...{"k": "두 글자", "h": "두 글자 모두<br>편안하다는 뜻이다", "b": "편안한 글자가 두 번 겹쳤지? 그래서 안녕은 아무 <em>탈</em>, 곧 걱정거리 없이 편안하다는 뜻이야.", "steps": ["편안히 쉬기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P121(S,'art/121-s1.webp',X,Y,W,H,'m121b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"햇볕 아래 편안한 고양이",'v28','middle');
    return ()=>U121(im,()=>show(g));}},
  {...{"k": "인사말", "h": "편안하냐고<br>묻는 인사다", "b": "'안녕하세요?'는 몸과 마음이 편안하냐고 <em>안부</em>를 묻는 말이야. 친구끼린 만날 때도 헤어질 때도 '안녕!' 해.", "steps": ["인사하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P121(S,'art/121-s2.webp',X,Y,W,H,'m121c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"만나서 반가운 참새 둘",'v28','middle');
    return ()=>U121(im,()=>show(g));}}],
 sum:{"lines": ["안녕은 한자 두 글자<br>安寧으로 쓴다.", "두 글자 모두<br>편안하다는 뜻이다.", "'안녕하세요'는 편안한지<br>안부를 묻는 인사다."], "words": [["안녕", "아무 탈 없이 편안함"], ["安寧", "편안할 안,<br>편안할 녕"], ["안부", "잘 지내는지<br>서로 묻는 일"]]},
 end:{...{"q": "'안녕히 가세요'의 '안녕히'는?", "a": "'탈 없이 편안하게'라는 뜻이야. 편안히 잘 가라는 인사지.", "h": "자기 전에<br>'안녕히 주무세요'<br>인사해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P121(S,'art/121-end.webp',X,Y,W,H,'m121d',.3);
   return ()=>U121(im);}}};
})();
