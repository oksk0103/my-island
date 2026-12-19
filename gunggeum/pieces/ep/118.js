(()=>{ /* 118. 세계의 식사 도구 — tools/ep-build.py 가 pieces/src/118.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F118=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P118=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F118(S,id,x,y,w,h)},S);
const U118=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[118]={...{"day": "1월 15일", "topic": "세계의 식사 도구", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"세계 사람은<br>무엇으로<br>밥을 먹을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/118-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"세계의 식탁 도구",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "젓가락", "h": "동아시아는<br>젓가락을 쓴다", "b": "젓가락은 3000년도 더 전에 <em>중국</em>에서 쓰였대. 우리나라, 일본, 베트남도 젓가락을 써.", "steps": ["집어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P118(S,'art/118-s0.webp',X,Y,W,H,'m118a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"젓가락이 놓인 밥상",'v28','middle');
    return ()=>U118(im,()=>show(g));}},
  {...{"k": "포크", "h": "서양 식탁엔<br>포크가 있다", "b": "포크는 <em>이탈리아</em>에서 먼저 널리 쓰였어. 지금은 서양 식탁에 꼭 놓이는 도구야.", "steps": ["찍어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P118(S,'art/118-s1.webp',X,Y,W,H,'m118b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"포크와 나이프가 놓인 식탁",'v28','middle');
    return ()=>U118(im,()=>show(g));}},
  {...{"k": "손", "h": "손으로 먹는<br>곳도 많다", "b": "인도에선 씻은 <em>오른손</em>으로 먹는 예절이 있어. 세계엔 손, 젓가락, 포크가 <em>모두</em> 많이 쓰여.", "steps": ["둘러보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P118(S,'art/118-s2.webp',X,Y,W,H,'m118c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바나나잎에 차린 밥상",'v28','middle');
    return ()=>U118(im,()=>show(g));}}],
 sum:{"lines": ["동아시아 사람들은<br>젓가락으로 먹는다.", "서양 식탁에는<br>포크가 꼭 놓인다.", "손으로 먹는 곳도 많고<br>저마다 예절이 있다."], "words": [["젓가락", "음식을 집는<br>가는 막대 한 쌍"], ["포크", "끝이 갈라져 음식을<br>찍어 먹는 도구"], ["예절", "서로를 아끼는<br>바른 몸가짐"]]},
 end:{...{"q": "젓가락은 무엇으로 만들까?", "a": "대나무 젓가락이 가장 흔했대. 나무, 뼈, 은으로 만든 젓가락도 있어.", "h": "집에 있는<br>젓가락을 모아<br>견줘 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P118(S,'art/118-end.webp',X,Y,W,H,'m118d',.3);
   return ()=>U118(im);}}};
})();
