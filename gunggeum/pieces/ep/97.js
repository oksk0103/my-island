(()=>{ /* 97. 요일 이름 — tools/ep-build.py 가 pieces/src/97.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F97=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P97=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F97(S,id,x,y,w,h)},S);
const U97=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[97]={...{"day": "12월 26일", "topic": "요일 이름", "cat": "말의 유래", "field": "국어", "frame": "v2"},
 cover:{h:"요일 이름은<br>어디서<br>왔을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/97-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"해와 달",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "해와 달", "h": "일요일은 해,<br>월요일은 달이다", "b": "일요일의 <em>일</em>은 해, 월요일의 <em>월</em>은 달을 뜻하는 한자야. 영어 선데이도 해의 날이라는 뜻이래.", "steps": ["해·달 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P97(S,'art/97-s0.webp',X,Y,W,H,'m97a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바다에 뜨는 해와 새벽 초승달",'v28','middle');
    return ()=>U97(im,()=>show(g));}},
  {...{"k": "다섯 별", "h": "화수목금토는<br>다섯 행성이다", "b": "화성, 수성, 목성, 금성, 토성은 맨눈에 보이는 <em>행성</em>이야. 옛사람들도 이 다섯을 알았어.", "steps": ["행성 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P97(S,'art/97-s1.webp',X,Y,W,H,'m97b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"화성·수성·목성·금성·토성",'v28','middle');
    return ()=>U97(im,()=>show(g));}},
  {...{"k": "칠요", "h": "일곱 빛이<br>일곱 날이 된다", "b": "해와 달, 다섯 행성을 합쳐 <em>칠요</em>라고 불렀어. 일곱 날에 하나씩 붙여 요일 이름이 됐대.", "steps": ["이름 붙이기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P97(S,'art/97-s2.webp',X,Y,W,H,'m97c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"해·달·다섯 행성의 일곱 등불",'v28','middle');
    return ()=>U97(im,()=>show(g));}}],
 sum:{"lines": ["일요일은 해의 날,<br>월요일은 달의 날이다.", "화수목금토는 맨눈에<br>보이는 다섯 행성이다.", "해·달·다섯 행성의<br>이름이 요일이 됐다."], "words": [["요일", "일주일의 날마다 붙인 이름"], ["행성", "해 둘레를 도는 둥근 천체"], ["칠요", "해와 달, 다섯 행성을<br>함께 부르는 말"]]},
 end:{...{"q": "천왕성 요일은 왜 없을까?", "a": "천왕성은 맨눈으로 보기 어려워 1781년에야 행성인 줄 알았어. 요일 이름이 생긴 한참 뒤였지.", "h": "달력을 보며<br>요일마다 해·달·<br>행성을 짚어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P97(S,'art/97-end.webp',X,Y,W,H,'m97d',.3);
   return ()=>U97(im);}}};
})();
