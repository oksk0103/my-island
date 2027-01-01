(()=>{ /* 129. 방귀 — tools/ep-build.py 가 pieces/src/129.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F129=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P129=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F129(S,id,x,y,w,h)},S);
const U129=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[129]={...{"day": "1월 26일", "topic": "방귀", "cat": "우리 몸", "field": "과학", "frame": "v2"},
 cover:{h:"방귀는<br>왜<br>나올까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/129-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"깜짝 놀란 강아지",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "삼킨 공기", "h": "먹고 마실 때<br>공기도 삼킨다", "b": "먹고 마실 때 <em>공기</em>도 조금 따라 들어와. 트림으로 안 나온 공기는 창자로 가.", "steps": ["꿀꺽하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P129(S,'art/129-s0.webp',X,Y,W,H,'m129a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"물과 함께 공기를 삼키는 강아지",'v28','middle');
    return ()=>U129(im,()=>show(g));}},
  {...{"k": "배 속 세균", "h": "세균이 배 속에서<br>기체를 만든다", "b": "<em>큰창자</em>에는 아주 작은 세균이 살아. 남은 음식을 잘게 나누면서 기체를 만들어.", "steps": ["배 속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P129(S,'art/129-s1.webp',X,Y,W,H,'m129b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"상상해 그린 큰창자 속 세균",'v28','middle');
    return ()=>U129(im,()=>show(g));}},
  {...{"k": "뿡!", "h": "모인 기체가<br>밖으로 나온다", "b": "모인 기체가 엉덩이로 나오면 <em>방귀</em>야. 놀랍게도 방귀의 99퍼센트는 냄새가 없대!", "steps": ["뿡 해 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P129(S,'art/129-s2.webp',X,Y,W,H,'m129c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"뿡! 하고 나온 강아지 방귀",'v28','middle');
    return ()=>U129(im,()=>show(g));}}],
 sum:{"lines": ["먹고 마실 때<br>공기도 조금 삼킨다.", "큰창자 속 세균이<br>기체를 만든다.", "모인 기체가 나오면<br>방귀가 된다."], "words": [["기체", "공기처럼 모양 없이<br>퍼지는 것"], ["큰창자", "배 속 음식 길의<br>끝쪽에 있는 굵은 관"], ["세균", "눈에 안 보일 만큼<br>아주 작은 생물"]]},
 end:{...{"q": "새도 방귀를 뀔까?", "a": "새는 보통 방귀를 안 뀐대. 먹은 것이 배 속을 아주 빨리 지나가거든.", "h": "물 마신 뒤<br>배에서 나는<br>소리를 들어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P129(S,'art/129-end.webp',X,Y,W,H,'m129d',.3);
   return ()=>U129(im);}}};
})();
