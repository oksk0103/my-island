(()=>{ /* 89. 새와 공룡 — tools/ep-build.py 가 pieces/src/89.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F89=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P89=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F89(S,id,x,y,w,h)},S);
const U89=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[89]={...{"day": "1월 16일", "topic": "새와 공룡", "cat": "옛 생물", "field": "과학", "frame": "v2"},
 cover:{h:"새가 공룡의<br>후손이라고?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/89-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"깃털 난 공룡",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "깃털 화석", "h": "깃털 난 공룡<br>화석이 나왔다", "b": "1996년, 중국에서 닭만 한 공룡 <em>화석</em>이 알려졌어. 머리부터 꼬리까지 깃털이 났지.", "steps": ["화석 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P89(S,'art/89-s0.webp',X,Y,W,H,'m89a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"깃털 자국이 남은 공룡 화석",'v28','middle');
    return ()=>U89(im,()=>show(g));}},
  {...{"k": "닮은 뼈", "h": "새와 공룡은<br>뼈가 닮았다", "b": "새 가슴엔 두 갈래로 갈라진 <em>갈래뼈</em>가 있어. 새와 가까운 공룡도 이 뼈와 속 빈 뼈가 있어.", "steps": ["뼈 비춰 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P89(S,'art/89-s1.webp',X,Y,W,H,'m89b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"둘 다 가진 갈래뼈",'v28','middle');
    return ()=>U89(im,()=>show(g));}},
  {...{"k": "후손", "h": "새는 오늘을 사는<br>공룡이다", "b": "새는 그런 공룡 무리에서 나온 <em>후손</em>이야. 그래서 닭도 펭귄도 앵무새도 공룡이래.", "steps": ["친구 모으기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P89(S,'art/89-s2.webp',X,Y,W,H,'m89c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"공룡과 오늘의 새들",'v28','middle');
    return ()=>U89(im,()=>show(g));}}],
 sum:{"lines": ["깃털이 난 공룡<br>화석이 나왔다.", "새와 가까운 공룡도<br>갈래뼈와 속 빈 뼈가 있다.", "새는 공룡 무리에서<br>나온 후손이다."], "words": [["화석", "돌 속에 남은<br>옛 생물의 흔적"], ["깃털", "새 몸을 덮은<br>가볍고 고운 털"], ["후손", "뒤를 이어 태어난<br>아들딸과 그 자손"]]},
 end:{...{"q": "새와 가장 가까운 친척은?", "a": "지금 사는 동물 가운데선 악어야. 생김새는 아주 달라도 새와 가장 가까운 친척이래.", "h": "창밖의 새를<br>보며 공룡 닮은<br>곳을 찾아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P89(S,'art/89-end.webp',X,Y,W,H,'m89d',.3);
   return ()=>U89(im);}}};
})();
