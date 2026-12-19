(()=>{ /* 107. 윷놀이 도개걸윷모 — tools/ep-build.py 가 pieces/src/107.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F107=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P107=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F107(S,id,x,y,w,h)},S);
const U107=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[107]={...{"day": "1월 5일", "topic": "윷놀이 도개걸윷모", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"도개걸윷모는<br>무슨<br>동물일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/107-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"윷가락 네 개",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "윷가락", "h": "윷가락 네 개를<br>던진다", "b": "<em>윷놀이</em>는 설날부터 대보름까지 하던 놀이야. 윷가락 넷을 던져 나온 모양대로 말을 옮겨.", "steps": ["던져 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P107(S,'art/107-s0.webp',X,Y,W,H,'m107a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"달밤에 던진 윷가락 네 개",'v28','middle');
    return ()=>U107(im,()=>show(g));}},
  {...{"k": "다섯 끗", "h": "도는 한 밭,<br>모는 다섯 밭", "b": "말이 서는 자리를 <em>밭</em>이라고 해. 도는 한 밭을 가고, 모는 다섯 밭이나 가.", "steps": ["밭 세어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P107(S,'art/107-s1.webp',X,Y,W,H,'m107b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"밭을 따라 가는 말",'v28','middle');
    return ()=>U107(im,()=>show(g));}},
  {...{"k": "다섯 동물", "h": "걸음 큰 동물일수록<br>멀리 간다", "b": "도는 돼지, 개는 개, 걸은 양, 윷은 소, 모는 말이라고 해. 걸음이 큰 동물일수록 <em>멀리</em> 가는 셈이야.", "steps": ["동물 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P107(S,'art/107-s2.webp',X,Y,W,H,'m107c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"돼지·개·양·소·말",'v28','middle');
    return ()=>U107(im,()=>show(g));}}],
 sum:{"lines": ["윷가락 네 개를 던져<br>나온 모양대로 간다.", "도는 한 밭, 모는<br>다섯 밭을 간다.", "도개걸윷모는 돼지·개·<br>양·소·말이라고 한다."], "words": [["윷판", "말을 옮기는 판,<br>밭이 스물아홉 개"], ["밭", "윷판에서 말이<br>서는 자리"], ["걸", "옛날에 양을<br>부르던 말"]]},
 end:{...{"q": "윷판에는 밭이 몇 개 있을까?", "a": "스물아홉 개야. 말 네 개가 먼저 다 빠져나오는 편이 이기지.", "h": "식구들과<br>윷을 던지고<br>말을 옮겨 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P107(S,'art/107-end.webp',X,Y,W,H,'m107d',.3);
   return ()=>U107(im);}}};
})();
