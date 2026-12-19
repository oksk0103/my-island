(()=>{ /* 87. 썰매 — tools/ep-build.py 가 pieces/src/87.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F87=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P87=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F87(S,id,x,y,w,h)},S);
const U87=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[87]={...{"day": "1월 14일", "topic": "썰매", "cat": "힘", "field": "과학", "frame": "v2"},
 cover:{h:"썰매는 왜<br>눈 위에서<br>미끄러질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/87-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"빨간 나무 썰매",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "마찰력", "h": "미끄러질 땐<br>붙잡는 힘이 있다", "b": "물건이 미끄러지면 바닥이 살짝 붙잡아. 움직임을 막는 이 힘을 <em>마찰력</em>이라고 해.", "steps": ["밀어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P87(S,'art/87-s0.webp',X,Y,W,H,'m87a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈 언덕을 내려가는 썰매",'v28','middle');
    return ()=>U87(im,()=>show(g));}},
  {...{"k": "거친 바닥", "h": "거친 바닥일수록<br>더 세게 붙잡는다", "b": "사포처럼 <em>거친</em> 바닥은 마찰력이 커. 얼음처럼 매끈한 바닥은 마찰력이 작아 잘 미끄러져.", "steps": ["바닥 바꾸기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P87(S,'art/87-s1.webp',X,Y,W,H,'m87b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"울퉁불퉁 흙길과 매끈한 얼음",'v28','middle');
    return ()=>U87(im,()=>show(g));}},
  {...{"k": "얇은 물", "h": "눈이 녹아<br>얇은 물이 생긴다", "b": "썰매가 눈을 비비면 열이 나서 눈이 살짝 녹아. 아주 얇은 <em>물막</em> 위로 미끄러지는 거야.", "steps": ["눈 녹이기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P87(S,'art/87-s2.webp',X,Y,W,H,'m87c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"썰매 날 밑의 얇은 물",'v28','middle');
    return ()=>U87(im,()=>show(g));}}],
 sum:{"lines": ["바닥은 미끄러지는<br>물건을 붙잡는다.", "거친 바닥일수록<br>마찰력이 크다.", "눈이 녹은 얇은 물이<br>썰매를 미끄럽게 한다."], "words": [["마찰력", "움직임을 막는 힘"], ["마찰열", "서로 비빌 때 생기는 열"], ["물막", "아주 얇게 깔린 물"]]},
 end:{...{"q": "아주 추운 날엔 왜 덜 미끄러울까?", "a": "너무 추우면 비벼서 난 열로 눈이 잘 안 녹아. 물이 덜 생겨서 덜 미끄러워.", "h": "두 손바닥을<br>빠르게 비비며<br>온기를 느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P87(S,'art/87-end.webp',X,Y,W,H,'m87d',.3);
   return ()=>U87(im);}}};
})();
