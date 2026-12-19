(()=>{ /* 114. 짜장면과 자장면 — tools/ep-build.py 가 pieces/src/114.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F114=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P114=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F114(S,id,x,y,w,h)},S);
const U114=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[114]={...{"day": "1월 11일", "topic": "짜장면과 자장면", "cat": "말의 유래", "field": "국어", "frame": "v2"},
 cover:{h:"짜장면일까,<br>자장면일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/114-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"짜장면 한 그릇",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "본디 말", "h": "중국에서<br>건너온 말이다", "b": "짜장면은 중국말 '자장'과 <em>면</em>이 합쳐진 말이야. 그래서 처음엔 '자장면'만 바른 말로 적었어.", "steps": ["볶아 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P114(S,'art/114-s0.webp',X,Y,W,H,'m114a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"보글보글 볶는 까만 장",'v28','middle');
    return ()=>U114(im,()=>show(g));}},
  {...{"k": "말소리", "h": "사람들은<br>'짜장'이라 한다", "b": "그런데 대부분의 사람이 <em>'짜장'</em>이라고 말했어. 서울 사람 열에 일곱 넘게 짜장면이라 썼대.", "steps": ["불러 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P114(S,'art/114-s1.webp',X,Y,W,H,'m114b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"짜장면을 부르는 강아지",'v28','middle');
    return ()=>U114(im,()=>show(g));}},
  {...{"k": "표준어", "h": "2011년에<br>둘 다 바른 말", "b": "그래서 2011년부터 짜장면도 <em>표준어</em>가 됐어. 이제 짜장면, 자장면 둘 다 바른 말이야.", "steps": ["둘 다 놓기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P114(S,'art/114-s2.webp',X,Y,W,H,'m114c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"나란히 놓인 두 그릇",'v28','middle');
    return ()=>U114(im,()=>show(g));}}],
 sum:{"lines": ["자장면은 중국에서<br>건너온 말이다.", "사람들은 대부분<br>'짜장'이라고 말했다.", "2011년에 짜장면도<br>표준어가 되었다."], "words": [["표준어", "나라에서 바른 말로<br>정한 말"], ["외래어", "다른 나라에서 와서<br>우리말처럼 쓰는 말"], ["복수 표준어", "뜻이 같은 두 말을<br>다 인정한 것"]]},
 end:{...{"q": "그때 함께 표준어가 된 말은?", "a": "'맨날'도 그때 표준어가 됐어. 전에는 뜻이 같은 '만날'만 바른 말이었거든.", "h": "식구들에게<br>짜장면인지<br>자장면인지 물어봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P114(S,'art/114-end.webp',X,Y,W,H,'m114d',.3);
   return ()=>U114(im);}}};
})();
