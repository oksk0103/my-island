(()=>{ /* 79. 구름과 비 — tools/ep-build.py 가 pieces/src/79.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F79=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P79=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F79(S,id,x,y,w,h)},S);
const U79=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[79]={...{"day": "1월 6일", "topic": "구름과 비", "cat": "날씨", "field": "과학", "frame": "v2"},
 cover:{h:"구름은<br>어떻게<br>비가 될까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/79-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"비구름",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "수증기", "h": "물이 수증기가 되어<br>하늘로 올라간다", "b": "물이 증발하면 눈에 잘 안 보이는 <em>수증기</em>가 돼. 수증기는 하늘 높이 올라가며 식어.", "steps": ["증발하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P79(S,'art/79-s0.webp',X,Y,W,H,'m79a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"연못에서 올라가는 수증기",'v28','middle');
    return ()=>U79(im,()=>show(g));}},
  {...{"k": "작은 물방울", "h": "식은 수증기가<br>물방울이 된다", "b": "식은 수증기는 먼지에 붙어 작은 물방울이 돼. 가벼운 물방울이 잔뜩 모여 뜬 게 <em>구름</em>이야.", "steps": ["가까이 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P79(S,'art/79-s1.webp',X,Y,W,H,'m79b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"작은 물방울로 된 구름",'v28','middle');
    return ()=>U79(im,()=>show(g));}},
  {...{"k": "빗방울", "h": "합쳐진 물방울이<br>비로 떨어진다", "b": "구름 속 물방울끼리 부딪쳐 <em>하나로</em> 합쳐져. 점점 커져 무거워지면 비로 떨어져.", "steps": ["비 내리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P79(S,'art/79-s2.webp',X,Y,W,H,'m79c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"커진 물방울이 비가 되어",'v28','middle');
    return ()=>U79(im,()=>show(g));}}],
 sum:{"lines": ["물이 증발해<br>수증기가 되어 오른다.", "식은 수증기가<br>작은 물방울 구름이 된다.", "물방울이 합쳐져 무거워져<br>비로 떨어진다."], "words": [["수증기", "물이 변한 기체,<br>눈에 잘 안 보여"], ["구름", "하늘에 뜬 아주<br>작은 물방울 무리"], ["빗방울", "구름에서 떨어지는<br>물방울"]]},
 end:{...{"q": "비구름은 왜 회색일까?", "a": "비구름은 아주 두껍거든. 두꺼울수록 햇빛이 덜 지나와서 어둡게 보여.", "h": "차가운 컵 겉에<br>물방울이 맺히는지<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P79(S,'art/79-end.webp',X,Y,W,H,'m79d',.3);
   return ()=>U79(im);}}};
})();
