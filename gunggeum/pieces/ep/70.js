(()=>{ /* 70. 달 구덩이 — tools/ep-build.py 가 pieces/src/70.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F70=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P70=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F70(S,id,x,y,w,h)},S);
const U70=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[70]={...{"day": "12월 28일", "topic": "달 구덩이", "cat": "하늘", "field": "과학", "frame": "v2"},
 cover:{h:"달에는 왜<br>구덩이가<br>많을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/70-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"구덩이 많은 달",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "우주 돌", "h": "우주 돌이 부딪쳐<br>구덩이가 생긴다", "b": "우주를 떠돌던 돌덩이가 달에 꽝 부딪쳐. 그릇처럼 움푹 팬 그 자리를 <em>크레이터</em>라고 해.", "steps": ["떨어뜨리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P70(S,'art/70-s0.webp',X,Y,W,H,'m70a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"달에 부딪치는 우주 돌",'v28','middle');
    return ()=>U70(im,()=>show(g));}},
  {...{"k": "달의 땅", "h": "달에는 공기도<br>비바람도 없다", "b": "달에는 <em>공기</em>가 거의 없어. 그래서 바람도 안 불고 비도 안 와.", "steps": ["달 둘러보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P70(S,'art/70-s1.webp',X,Y,W,H,'m70b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바람도 구름도 없는 달의 땅",'v28','middle');
    return ()=>U70(im,()=>show(g));}},
  {...{"k": "그대로", "h": "한번 생긴 구덩이는<br>지워지지 않는다", "b": "깎아 낼 비바람이 없으니 구덩이가 <em>그대로</em> 남아. 그렇게 쌓여 수천 개도 넘게 보여.", "steps": ["오래 기다리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P70(S,'art/70-s2.webp',X,Y,W,H,'m70c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"크고 작은 구덩이가 가득한 달",'v28','middle');
    return ()=>U70(im,()=>show(g));}}],
 sum:{"lines": ["우주 돌이 부딪쳐<br>구덩이가 생긴다.", "달에는 공기도<br>비바람도 없다.", "구덩이가 지워지지 않고<br>그대로 쌓인다."], "words": [["크레이터", "돌이 부딪쳐 움푹 팬 구덩이"], ["공기", "지구를 둘러싼 기체"], ["비바람", "비와 바람. 땅을 조금씩 깎는다"]]},
 end:{...{"q": "지구에는 왜 구덩이가 적을까?", "a": "지구에도 돌이 떨어졌어. 비바람과 움직이는 땅이 거의 다 지웠대.", "h": "밀가루 위에<br>작은 돌을 톡<br>떨어뜨려 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P70(S,'art/70-end.webp',X,Y,W,H,'m70d',.3);
   return ()=>U70(im);}}};
})();
