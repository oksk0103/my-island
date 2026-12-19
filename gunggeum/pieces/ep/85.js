(()=>{ /* 85. 문어 심장 — tools/ep-build.py 가 pieces/src/85.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F85=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P85=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F85(S,id,x,y,w,h)},S);
const U85=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[85]={...{"day": "1월 12일", "topic": "문어 심장", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"문어는<br>심장이<br>몇 개일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/85-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"바닷속 문어",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "파란 피", "h": "문어 피는<br>파란색이다", "b": "문어 피에는 산소를 나르는 <em>구리</em> 단백질이 있어. 이 구리 때문에 피가 파랗게 보여.", "steps": ["피 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P85(S,'art/85-s0.webp',X,Y,W,H,'m85a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"파란 피가 흐르는 문어",'v28','middle');
    return ()=>U85(im,()=>show(g));}},
  {...{"k": "아가미 심장", "h": "작은 심장 둘이<br>아가미로 피를 민다", "b": "문어는 <em>아가미</em>로 물속 산소를 얻어. 아가미마다 작은 심장이 붙어 피를 밀어 줘.", "steps": ["아가미 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P85(S,'art/85-s1.webp',X,Y,W,H,'m85b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"아가미 옆 작은 심장 둘",'v28','middle');
    return ()=>U85(im,()=>show(g));}},
  {...{"k": "몸 심장", "h": "몸 심장 하나가<br>온몸에 피를 보낸다", "b": "산소를 받은 피는 또 다른 심장이 온몸으로 보내. 그래서 문어 심장은 모두 <em>셋</em>이야.", "steps": ["심장 세기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P85(S,'art/85-s2.webp',X,Y,W,H,'m85c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"빛나는 심장 셋",'v28','middle');
    return ()=>U85(im,()=>show(g));}}],
 sum:{"lines": ["문어 피는 구리 때문에<br>파랗게 보인다.", "작은 심장 둘이<br>아가미로 피를 민다.", "몸 심장 하나가<br>온몸에 피를 보낸다."], "words": [["구리", "산소를 나르는 단백질에<br>든 금속"], ["아가미", "물속 산소를 얻는 곳"], ["심장", "피를 밀어 보내는 펌프"]]},
 end:{...{"q": "문어는 왜 헤엄보다 기어 다닐까?", "a": "헤엄칠 땐 몸 심장이 잠깐 멈추거든. 그래서 헤엄치면 금방 지쳐.", "h": "문어 다리 여덟과<br>심장 셋을<br>그려 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P85(S,'art/85-end.webp',X,Y,W,H,'m85d',.3);
   return ()=>U85(im);}}};
})();
