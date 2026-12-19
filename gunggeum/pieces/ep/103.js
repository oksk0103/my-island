(()=>{ /* 103. 떡국 — tools/ep-build.py 가 pieces/src/103.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F103=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P103=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F103(S,id,x,y,w,h)},S);
const U103=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[103]={...{"day": "1월 1일", "topic": "떡국", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"떡국 먹으면<br>왜 한 살<br>더 먹을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/103-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"설날 떡국",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "설날 음식", "h": "떡국은 설날에<br>먹는 음식이다", "b": "떡국은 맑은 국에 하얀 <em>가래떡</em>을 썰어 넣고 끓인 음식이야. 새해를 깨끗하게 맞자며 설날에 먹었대.", "steps": ["상 차려 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P103(S,'art/103-s0.webp',X,Y,W,H,'m103a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"설날 아침의 떡국 상",'v28','middle');
    return ()=>U103(im,()=>show(g));}},
  {...{"k": "떡 모양", "h": "긴 떡과 둥근 떡에<br>바람을 담는다", "b": "길게 뽑은 가래떡은 오래 <em>건강</em>하라는 뜻이래. 동그랗게 썬 떡은 둥근 <em>해</em>를 닮았대.", "steps": ["떡 썰어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P103(S,'art/103-s1.webp',X,Y,W,H,'m103b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"길쭉한 가래떡과 둥근 떡",'v28','middle');
    return ()=>U103(im,()=>show(g));}},
  {...{"k": "한 살 더", "h": "떡국 한 그릇에<br>한 살을 더한다", "b": "설날 떡국 한 그릇을 먹으면 한 살 더 먹었다고 해. 옛 시에선 <em>첨세병</em>이라 불렀어.", "steps": ["한 그릇 먹기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P103(S,'art/103-s2.webp',X,Y,W,H,'m103c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"김이 오르는 떡국 한 그릇",'v28','middle');
    return ()=>U103(im,()=>show(g));}}],
 sum:{"lines": ["떡국은 설날 아침에<br>먹는 음식이다.", "긴 떡엔 건강을 바라는 뜻이,<br>둥근 떡엔 해의 모양이 담겼다.", "떡국 한 그릇에<br>한 살 더 먹는다고 한다."], "words": [["가래떡", "쌀가루를 쪄서<br>길게 뽑은 흰떡"], ["설날", "새해를 시작하는 첫날"], ["첨세병", "나이를 먹게 하는 떡"]]},
 end:{...{"q": "개성 떡국 떡은 어떤 모양일까?", "a": "조랭이떡이야. 가는 흰떡 가운데를 잘록하게 만들어.", "h": "떡국 떡을<br>손바닥에 올려<br>모양을 살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P103(S,'art/103-end.webp',X,Y,W,H,'m103d',.3);
   return ()=>U103(im);}}};
})();
