(()=>{ /* 101. 스페인 새해 포도 — tools/ep-build.py 가 pieces/src/101.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F101=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P101=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F101(S,id,x,y,w,h)},S);
const U101=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[101]={...{"day": "12월 30일", "topic": "스페인 새해 포도", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"새해에<br>포도 열두 알<br>먹는 나라는?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/101-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"열두 알 포도",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "스페인", "h": "스페인은 새해를<br>포도로 맞는다", "b": "스페인에선 12월 31일 밤에 <em>포도</em> 열두 알을 준비해. 자정에 울리는 시계 종소리에 맞춰 먹으려는 거야.", "steps": ["포도 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P101(S,'art/101-s0.webp',X,Y,W,H,'m101a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"그릇에 담긴 포도 열두 알",'v28','middle');
    return ()=>U101(im,()=>show(g));}},
  {...{"k": "종소리", "h": "종이 울릴 때마다<br>한 알씩 먹는다", "b": "자정에 시계 종이 열두 번 울리면 한 번에 한 알씩 먹어. 마드리드 <em>솔광장</em> 시계 종소리가 가장 유명해.", "steps": ["종 울리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P101(S,'art/101-s1.webp',X,Y,W,H,'m101b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"자정을 가리키는 광장 시계",'v28','middle');
    return ()=>U101(im,()=>show(g));}},
  {...{"k": "열두 달", "h": "한 알은<br>한 달의 행운이다", "b": "포도 한 알은 새해의 한 달을 뜻해. 열두 알을 다 먹으면 <em>한 해 내내</em> 운이 좋다고 믿는대.", "steps": ["한 바퀴 돌기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P101(S,'art/101-s2.webp',X,Y,W,H,'m101c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"열두 달을 뜻하는 열두 알",'v28','middle');
    return ()=>U101(im,()=>show(g));}}],
 sum:{"lines": ["스페인은 12월 31일 밤<br>포도 열두 알을 준비한다.", "자정 종이 한 번 울릴 때<br>포도를 한 알씩 먹는다.", "포도 열두 알은<br>새해 열두 달을 뜻한다."], "words": [["자정", "밤 12시, 날이 바뀌는 때"], ["솔광장", "큰 시계로 이름난<br>마드리드의 광장"], ["행운", "좋은 운"]]},
 end:{...{"q": "왜 하필 포도를 먹게 됐을까?", "a": "포도가 너무 많이 열린 해에 농부들이 권했다는 이야기가 전해. 1900년대 초쯤이래.", "h": "귤 조각 열두 개에<br>달마다 바람을<br>하나씩 담아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P101(S,'art/101-end.webp',X,Y,W,H,'m101d',.3);
   return ()=>U101(im);}}};
})();
