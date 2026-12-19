(()=>{ /* 104. 새해가 먼저 오는 나라 — tools/ep-build.py 가 pieces/src/104.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F104=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P104=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F104(S,id,x,y,w,h)},S);
const U104=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[104]={...{"day": "1월 2일", "topic": "새해가 먼저 오는 나라", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"새해가<br>가장 먼저<br>오는 나라는?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/104-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"새해 첫 섬",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "도는 지구", "h": "나라마다<br>시각이 다르다", "b": "지구는 하루에 한 바퀴 돌아. 해를 본 곳은 낮, 등진 곳은 밤이라 나라마다 <em>시각</em>이 달라.", "steps": ["돌려 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P104(S,'art/104-s0.webp',X,Y,W,H,'m104a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"낮과 밤이 함께 있는 지구",'v28','middle');
    return ()=>U104(im,()=>show(g));}},
  {...{"k": "날짜의 선", "h": "날짜가 바뀌는<br>선이 있다", "b": "태평양 한가운데엔 약속의 선 <em>날짜변경선</em>이 있어. 선의 서쪽이 동쪽보다 하루 앞서.", "steps": ["선 넘어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P104(S,'art/104-s1.webp',X,Y,W,H,'m104b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"태평양을 지나는 날짜의 선",'v28','middle');
    return ()=>U104(im,()=>show(g));}},
  {...{"k": "키리바시", "h": "키리바시가<br>새해를 먼저 연다", "b": "<em>키리바시</em>는 이 선을 나라 동쪽 끝으로 옮겼어. 그래서 새해를 가장 먼저 맞아.", "steps": ["새해 맞기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P104(S,'art/104-s2.webp',X,Y,W,H,'m104c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"새해를 가장 먼저 맞는 섬",'v28','middle');
    return ()=>U104(im,()=>show(g));}}],
 sum:{"lines": ["지구가 돌아서 나라마다<br>시각이 다르다.", "태평양에 날짜가<br>바뀌는 선이 있다.", "키리바시는 선 바로<br>서쪽이라 새해가 먼저다."], "words": [["시각", "시간의 어느 한 때"], ["날짜변경선", "날짜를 나누는<br>약속의 선"], ["키리바시", "태평양의 섬나라"]]},
 end:{...{"q": "우리나라는 키리바시보다 얼마나 늦을까?", "a": "다섯 시간 늦어. 키리바시 동쪽 섬이 새해 0시일 때 우리는 아직 저녁 7시야.", "h": "어두운 방에서<br>손전등으로 공을<br>비추며 돌려 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P104(S,'art/104-end.webp',X,Y,W,H,'m104d',.3);
   return ()=>U104(im);}}};
})();
