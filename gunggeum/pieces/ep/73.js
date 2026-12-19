(()=>{ /* 73. 카멜레온 색 — tools/ep-build.py 가 pieces/src/73.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F73=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P73=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F73(S,id,x,y,w,h)},S);
const U73=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[73]={...{"day": "12월 31일", "topic": "카멜레온 색", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"카멜레온은<br>어떻게 색을<br>바꿀까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/73-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"초록 카멜레온",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "피부 속", "h": "피부 속에 작은<br>결정이 줄지어 있다", "b": "피부 속 세포에 아주 작은 <em>결정</em>이 가지런히 줄지어 있어. 이 결정들이 빛을 되비춰 색을 만들어.", "steps": ["들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P73(S,'art/73-s0.webp',X,Y,W,H,'m73a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"피부 속에 줄지어 선 결정",'v28','middle');
    return ()=>U73(im,()=>show(g));}},
  {...{"k": "촘촘할 때", "h": "편안할 땐 촘촘해서<br>초록빛을 띤다", "b": "마음이 편안하면 결정들이 <em>촘촘하게</em> 모여 있어. 그러면 파란빛과 초록빛을 되비춰.", "steps": ["쉬게 하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P73(S,'art/73-s1.webp',X,Y,W,H,'m73b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"편안할 때의 초록 카멜레온",'v28','middle');
    return ()=>U73(im,()=>show(g));}},
  {...{"k": "벌어질 때", "h": "들뜨면 벌어져서<br>노랑 빨강이 된다", "b": "들뜨면 결정 사이가 <em>벌어져</em> 노랑, 주황, 빨강을 되비춰. 숨으려는 게 아니라 마음을 알리는 신호야.", "steps": ["만나 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P73(S,'art/73-s2.webp',X,Y,W,H,'m73c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"들떠서 노랗게 변한 카멜레온",'v28','middle');
    return ()=>U73(im,()=>show(g));}}],
 sum:{"lines": ["피부 속에 작은 결정이<br>줄지어 있다.", "편안하면 촘촘해서<br>초록빛을 되비춘다.", "들뜨면 벌어져서<br>노랑 빨강을 되비춘다."], "words": [["결정", "알갱이가 가지런히 쌓인 것"], ["되비추다", "들어온 빛을 도로 내보내다"], ["신호", "마음이나 뜻을 알리는 표시"]]},
 end:{...{"q": "추운 아침엔 왜 몸이 어두워질까?", "a": "어두운 색은 햇볕을 잘 받거든. 추운 아침엔 몸을 어둡게 해서 빨리 데워.", "h": "비눗방울을 불어<br>무지갯빛을<br>찾아봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P73(S,'art/73-end.webp',X,Y,W,H,'m73d',.3);
   return ()=>U73(im);}}};
})();
