(()=>{ /* 110. 깨끗이 — tools/ep-build.py 가 pieces/src/110.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F110=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P110=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F110(S,id,x,y,w,h)},S);
const U110=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[110]={...{"day": "1월 7일", "topic": "깨끗이", "cat": "맞춤법", "field": "국어", "frame": "v2"},
 cover:{h:"깨끗이일까,<br>깨끗히일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/110-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"갸웃하는 고양이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "바른 말", "h": "‘깨끗이’가<br>바른 말이다", "b": "‘깨끗히’가 아니라 <em>깨끗이</em>로 적어. “아기 고양이가 몸을 깨끗이 씻었어.”", "steps": ["씻어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P110(S,'art/110-s0.webp',X,Y,W,H,'m110a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"몸을 깨끗이 씻은 고양이",'v28','middle');
    return ()=>U110(im,()=>show(g));}},
  {...{"k": "소리", "h": "[깨끄시]라고<br>소리 낸다", "b": "깨끗이는 [깨끄시]라고 읽어. [깨끄치]가 아니라 <em>[깨끄시]</em>로 소리 나서 ‘이’로 적는 거야.", "steps": ["읽어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P110(S,'art/110-s1.webp',X,Y,W,H,'m110b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"소리에 귀 기울이는 고양이",'v28','middle');
    return ()=>U110(im,()=>show(g));}},
  {...{"k": "ㅅ 받침", "h": "ㅅ 받침 뒤에는<br>‘이’를 쓴다", "b": "‘깨끗’처럼 <em>ㅅ</em> 받침으로 끝나면 ‘이’를 붙여. 따뜻이, 느긋이도 그렇게 써.", "steps": ["붙여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P110(S,'art/110-s2.webp',X,Y,W,H,'m110c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"따뜻이 이불을 덮은 고양이",'v28','middle');
    return ()=>U110(im,()=>show(g));}}],
 sum:{"lines": ["‘깨끗히’가 아니라<br>‘깨끗이’가 바른 말이다.", "깨끗이는 [깨끄치]가 아니라<br>[깨끄시]로 소리 난다.", "ㅅ 받침으로 끝나면<br>‘이’를 붙여 쓴다."], "words": [["깨끗이", "더러운 것 없이<br>말끔하게"], ["받침", "글자 아래에<br>받쳐 적는 자음"], ["따뜻이", "덥지 않을 만큼<br>알맞게 따스하게"]]},
 end:{...{"q": "‘반듯이’는 ‘이’일까, ‘히’일까?", "a": "‘반듯이’로 적어. ‘반듯’도 ㅅ 받침으로 끝나거든.", "h": "책상 위를<br>깨끗이<br>치워 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P110(S,'art/110-end.webp',X,Y,W,H,'m110d',.3);
   return ()=>U110(im);}}};
})();
