(()=>{ /* 96. 여름 크리스마스 — tools/ep-build.py 가 pieces/src/96.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F96=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P96=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F96(S,id,x,y,w,h)},S);
const U96=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[96]={...{"day": "12월 25일", "topic": "여름 크리스마스", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"여름에<br>크리스마스를<br>맞는다고?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/96-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"여름의 코알라",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "호주", "h": "호주의 12월은<br>한여름이다", "b": "호주는 12월부터 2월까지가 여름이야. 크리스마스에 <em>바닷가</em>로 가는 사람도 많대.", "steps": ["바닷가 가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P96(S,'art/96-s0.webp',X,Y,W,H,'m96a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"호주 바닷가의 크리스마스",'v28','middle');
    return ()=>U96(im,()=>show(g));}},
  {...{"k": "기운 지구", "h": "지구는 기울어져<br>해를 돈다", "b": "지구는 도는 <em>축</em>이 비스듬히 기운 채 해를 돌아. 계절은 이 기울기 때문에 생겨.", "steps": ["지구 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P96(S,'art/96-s1.webp',X,Y,W,H,'m96b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"축이 기울어진 채 도는 지구",'v28','middle');
    return ()=>U96(im,()=>show(g));}},
  {...{"k": "반대 계절", "h": "남쪽과 북쪽은<br>계절이 반대다", "b": "12월엔 지구 남쪽 <em>남반구</em>가 해 쪽으로 기울어 햇빛을 곧게 받아. 그래서 호주는 여름이야.", "steps": ["햇빛 비추기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P96(S,'art/96-s2.webp',X,Y,W,H,'m96c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"12월, 햇빛을 곧게 받는 남반구",'v28','middle');
    return ()=>U96(im,()=>show(g));}}],
 sum:{"lines": ["호주는 12월부터<br>2월까지가 여름이다.", "지구는 축이 기울어진<br>채로 해를 돈다.", "12월엔 남반구가 해 쪽으로<br>기울어 여름이 된다."], "words": [["축", "팽이처럼 돌 때 중심이 되는 줄"], ["남반구", "지구의 남쪽 절반"], ["계절", "봄·여름·가을·겨울"]]},
 end:{...{"q": "그럼 호주의 겨울은 몇 월일까?", "a": "6월부터 8월까지야. 우리가 한여름일 때 호주는 겨울이지.", "h": "지구본에서<br>우리나라와<br>호주를 찾아봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P96(S,'art/96-end.webp',X,Y,W,H,'m96d',.3);
   return ()=>U96(im);}}};
})();
