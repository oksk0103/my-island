(()=>{ /* 91. 몸 떨림 — tools/ep-build.py 가 pieces/src/91.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F91=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P91=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F91(S,id,x,y,w,h)},S);
const U91=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[91]={...{"day": "1월 18일", "topic": "몸 떨림", "cat": "우리 몸", "field": "과학", "frame": "v2"},
 cover:{h:"추우면<br>몸이 왜<br>떨릴까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/91-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"떨고 있는 강아지",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "추위 알림", "h": "살갗이 추위를<br>뇌에 알린다", "b": "우리 몸은 37도쯤으로 따뜻한 게 좋아. 살갗의 <em>감지기</em>가 추위를 느끼면 뇌에 얼른 알려.", "steps": ["찬바람 불기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P91(S,'art/91-s0.webp',X,Y,W,H,'m91a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"찬바람을 맞은 강아지",'v28','middle');
    return ()=>U91(im,()=>show(g));}},
  {...{"k": "떨림", "h": "근육이 빠르게<br>조였다 풀린다", "b": "그러면 <em>근육</em>이 아주 빠르게 조였다 풀렸다를 되풀이해. 이게 바로 오들오들 <em>떨림</em>이야.", "steps": ["오들오들"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P91(S,'art/91-s1.webp',X,Y,W,H,'m91b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"오들오들 떠는 강아지",'v28','middle');
    return ()=>U91(im,()=>show(g));}},
  {...{"k": "열", "h": "움직인 근육이<br>열을 낸다", "b": "근육은 움직일 때 열을 내. 많이 움직일수록 열이 더 나서 몸이 <em>따뜻해져</em>.", "steps": ["몸 데우기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P91(S,'art/91-s2.webp',X,Y,W,H,'m91c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"속부터 따뜻해진 강아지",'v28','middle');
    return ()=>U91(im,()=>show(g));}}],
 sum:{"lines": ["살갗이 추위를 느껴<br>뇌에 알린다.", "근육이 빠르게<br>조였다 풀렸다 한다.", "움직인 근육이<br>열을 내 몸을 데운다."], "words": [["감지기", "무엇을 알아채는<br>작은 장치"], ["근육", "몸을 움직이는<br>힘살"], ["떨림", "근육이 빠르게<br>조였다 풀리는 것"]]},
 end:{...{"q": "추우면 왜 닭살이 돋을까?", "a": "털뿌리의 작은 근육이 조여서 털이 서거든. 선 털 사이에 따뜻한 공기가 갇혀 열이 덜 빠져나가.", "h": "제자리에서<br>콩콩 뛰고 몸이<br>데워지나 느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P91(S,'art/91-end.webp',X,Y,W,H,'m91d',.3);
   return ()=>U91(im);}}};
})();
