(()=>{ /* 108. 열두 띠와 쥐 — tools/ep-build.py 가 pieces/src/108.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F108=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P108=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F108(S,id,x,y,w,h)},S);
const U108=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[108]={...{"day": "12월 22일", "topic": "열두 띠와 쥐", "cat": "옛이야기", "field": "국어", "frame": "v2"},
 cover:{h:"열두 띠에서<br>쥐는 어떻게<br>첫째일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/108-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"첫째가 된 쥐",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "열두 띠", "h": "띠 동물은<br>모두 열둘이다", "b": "<em>띠</em>는 태어난 해를 동물 이름으로 부르는 말이야. 쥐, 소, 호랑이부터 돼지까지 열두 동물이 차례로 돌아와.", "steps": ["차례 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P108(S,'art/108-s0.webp',X,Y,W,H,'m108a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"쥐부터 돼지까지 열두 동물",'v28','middle');
    return ()=>U108(im,()=>show(g));}},
  {...{"k": "옛이야기", "h": "소는 일찍<br>길을 떠난다", "b": "전해 오는 이야기에선 하늘나라에 먼저 온 열두 동물이 상을 받는댔어. 달리기에 자신 없던 소는 <em>일찍</em> 길을 나섰지.", "steps": ["따라가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P108(S,'art/108-s1.webp',X,Y,W,H,'m108b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"달밤에 먼저 길을 나선 소",'v28','middle');
    return ()=>U108(im,()=>show(g));}},
  {...{"k": "첫째", "h": "쥐가 먼저<br>뛰어내린다", "b": "눈치 빠른 쥐는 소 등에 <em>몰래</em> 탔어. 소가 하늘 문에 들어서자마자 날쌔게 뛰어내려 첫째가 됐대.", "steps": ["뛰어내리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P108(S,'art/108-s2.webp',X,Y,W,H,'m108c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"하늘 문 앞에서 뛰어내리는 쥐",'v28','middle');
    return ()=>U108(im,()=>show(g));}}],
 sum:{"lines": ["띠는 쥐부터 돼지까지<br>열두 동물이다.", "옛이야기에서 소는<br>일찍 길을 떠났다.", "쥐는 소 등에서 먼저<br>뛰어내려 첫째가 됐다."], "words": [["띠", "태어난 해를 동물로 부르는 말"], ["차례", "앞뒤로 늘어선 순서"], ["눈치", "남의 마음을 재빨리<br>알아채는 힘"]]},
 end:{...{"q": "2027년은 무슨 띠 해일까?", "a": "2027년은 양띠 해야. 양은 열두 띠 가운데 여덟째 차례거든.", "h": "식구들 띠를<br>물어보고<br>차례로 세워 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P108(S,'art/108-end.webp',X,Y,W,H,'m108d',.3);
   return ()=>U108(im);}}};
})();
