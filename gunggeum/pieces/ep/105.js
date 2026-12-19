(()=>{ /* 105. 원숭이도 나무에서 떨어진다 — tools/ep-build.py 가 pieces/src/105.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F105=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P105=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F105(S,id,x,y,w,h)},S);
const U105=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[105]={...{"day": "1월 3일", "topic": "원숭이도 나무에서 떨어진다", "cat": "속담", "field": "국어", "frame": "v2"},
 cover:{h:"원숭이도<br>나무에서<br>떨어질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/105-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"나무 위 원숭이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "나무 타기", "h": "원숭이는<br>나무를 잘 탄다", "b": "원숭이는 주로 나무 위에서 살며 긴 팔로 가지를 잡아. <em>꼬리</em>로 감는 원숭이도 있어.", "steps": ["건너가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P105(S,'art/105-s0.webp',X,Y,W,H,'m105a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"꼬리로 가지를 감은 원숭이",'v28','middle');
    return ()=>U105(im,()=>show(g));}},
  {...{"k": "앗, 실수", "h": "그런 원숭이도<br>미끄러질 때가 있다", "b": "나무를 잘 타는 원숭이도 <em>가끔</em>은 떨어질 수 있대. 속담은 이 모습을 사람 일에 빗댄 말이야.", "steps": ["미끄러지기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P105(S,'art/105-s1.webp',X,Y,W,H,'m105b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"앗! 거꾸로 매달린 원숭이",'v28','middle');
    return ()=>U105(im,()=>show(g));}},
  {...{"k": "속담 뜻", "h": "잘하는 사람도<br>실수할 수 있다", "b": "아무리 잘하는 사람도 가끔 <em>실수</em>할 수 있다는 뜻이야. 그러니 익숙한 일도 차근차근 하자.", "steps": ["다시 오르기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P105(S,'art/105-s2.webp',X,Y,W,H,'m105c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"차근차근 다시 오르는 원숭이",'v28','middle');
    return ()=>U105(im,()=>show(g));}}],
 sum:{"lines": ["원숭이는 나무 위에서<br>살며 나무를 잘 탄다.", "그런 원숭이도 가끔<br>떨어질 때가 있다.", "잘하는 사람도 가끔<br>실수할 수 있다."], "words": [["속담", "옛날부터 전해 오는<br>짧은 지혜의 말"], ["빗대다", "다른 것에 견주어<br>말하다"], ["익숙하다", "여러 번 해 봐서<br>서투르지 않다"]]},
 end:{...{"q": "원숭이를 부르던 옛말도 있을까?", "a": "옛날엔 원숭이를 ‘납’이라고 불렀어. 지금 쓰는 ‘잔나비’도 이 말에서 왔대.", "h": "잘하는 일도<br>한 번 더<br>살피며 해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P105(S,'art/105-end.webp',X,Y,W,H,'m105d',.3);
   return ()=>U105(im);}}};
})();
