(()=>{ /* 95. 소 잃고 외양간 고친다 — tools/ep-build.py 가 pieces/src/95.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F95=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P95=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F95(S,id,x,y,w,h)},S);
const U95=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[95]={...{"day": "12월 24일", "topic": "소 잃고 외양간 고친다", "cat": "속담", "field": "국어", "frame": "v2"},
 cover:{h:"소 잃고<br>외양간은<br>왜 고칠까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/95-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"외양간의 소",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "외양간", "h": "외양간은<br>소의 집이다", "b": "<em>외양간</em>은 옛 농가에서 소나 말을 기르던 곳이야. 여물통인 <em>구유</em>도 거기 있었지.", "steps": ["들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P95(S,'art/95-s0.webp',X,Y,W,H,'m95a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"구유에서 여물을 먹는 소",'v28','middle');
    return ()=>U95(im,()=>show(g));}},
  {...{"k": "귀한 소", "h": "소는 집안의<br>큰 일꾼이다", "b": "소는 쟁기를 끌어 논밭을 갈고 짐도 날랐어. 값도 비싸서 식구처럼 <em>귀하게</em> 여겼대.", "steps": ["일하는 소 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P95(S,'art/95-s1.webp',X,Y,W,H,'m95b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"수레를 끄는 소와 쟁기",'v28','middle');
    return ()=>U95(im,()=>show(g));}},
  {...{"k": "속담 뜻", "h": "잃고 나서<br>고치면 늦다", "b": "소가 나간 뒤에 문을 고치면 이미 늦었지. 잘못된 뒤엔 소용없으니 <em>미리</em> 챙기란 말이야.", "steps": ["빈 외양간 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P95(S,'art/95-s2.webp',X,Y,W,H,'m95c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"소가 떠난 뒤의 빈 외양간",'v28','middle');
    return ()=>U95(im,()=>show(g));}}],
 sum:{"lines": ["외양간은 소나 말을<br>기르던 곳이다.", "소는 논밭을 갈던<br>귀한 일꾼이었다.", "잃고 나서 고치면<br>늦으니 미리 챙긴다."], "words": [["외양간", "소나 말을 기르는 곳"], ["구유", "여물을 담아 주는 통"], ["쟁기", "소가 끌어 논밭을 가는 도구"]]},
 end:{...{"q": "소 말고 양으로 하는 말도 있을까?", "a": "‘망양보뢰’라는 한자말이 있어. 양을 잃고 우리를 고친다는 뜻이야.", "h": "내일 준비물을<br>오늘 저녁에<br>미리 챙겨 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P95(S,'art/95-end.webp',X,Y,W,H,'m95d',.3);
   return ()=>U95(im);}}};
})();
