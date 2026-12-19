(()=>{ /* 117. 떡볶이 — tools/ep-build.py 가 pieces/src/117.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F117=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P117=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F117(S,id,x,y,w,h)},S);
const U117=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[117]={...{"day": "1월 14일", "topic": "떡볶이", "cat": "맞춤법", "field": "국어", "frame": "v2"},
 cover:{h:"떡볶이는<br>왜 떡볶기가<br>아닐까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/117-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"빨간 떡볶이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "바른 말", "h": "‘떡볶이’가<br>바른 말이다", "b": "‘떡볶기’가 아니라 <em>떡볶이</em>로 적어. 소리가 [떡뽀끼]로 나서 헷갈리기 쉽거든.", "steps": ["적어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P117(S,'art/117-s0.webp',X,Y,W,H,'m117a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"보글보글 끓는 떡볶이",'v28','middle');
    return ()=>U117(im,()=>show(g));}},
  {...{"k": "볶다", "h": "‘볶다’의 ‘볶’을<br>그대로 적는다", "b": "떡볶이는 ‘떡’에 ‘볶다’의 <em>볶</em>과 ‘이’가 붙은 말이야. 소리가 바뀌어도 ‘볶’은 그대로 적어.", "steps": ["나눠 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P117(S,'art/117-s1.webp',X,Y,W,H,'m117b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"프라이팬에서 볶는 떡",'v28','middle');
    return ()=>U117(im,()=>show(g));}},
  {...{"k": "-이", "h": "음식 이름에<br>‘-이’를 붙인다", "b": "‘-기’는 주로 하는 일을, ‘-이’는 <em>물건</em>을 나타내. 떡볶이는 먹는 음식이라서 ‘-이’를 붙여.", "steps": ["붙여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P117(S,'art/117-s2.webp',X,Y,W,H,'m117c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"접시에 담긴 떡볶이",'v28','middle');
    return ()=>U117(im,()=>show(g));}}],
 sum:{"lines": ["‘떡볶기’가 아니라<br>‘떡볶이’가 바른 말이다.", "떡볶이는 ‘볶다’의<br>‘볶’을 그대로 적는다.", "음식 같은 물건 이름엔<br>‘-이’를 붙인다."], "words": [["볶다", "기름에 뒤적이며<br>익히다"], ["떡볶이", "떡을 양념과 함께<br>볶은 음식"], ["연필깎이", "연필을 깎는 물건"]]},
 end:{...{"q": "‘연필깎기’일까, ‘연필깎이’일까?", "a": "‘연필깎이’로 적어. 연필을 깎는 물건이라서 ‘-이’를 붙이거든.", "h": "‘-이’로 끝나는<br>물건을 집에서<br>찾아봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P117(S,'art/117-end.webp',X,Y,W,H,'m117d',.3);
   return ()=>U117(im);}}};
})();
