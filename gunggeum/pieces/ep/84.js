(()=>{ /* 84. 눈길 소금 — tools/ep-build.py 가 pieces/src/84.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F84=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P84=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F84(S,id,x,y,w,h)},S);
const U84=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[84]={...{"day": "1월 11일", "topic": "눈길 소금", "cat": "물의 변신", "field": "과학", "frame": "v2"},
 cover:{h:"눈길에<br>왜 소금을<br>뿌릴까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/84-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"눈 위의 소금",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "얼음", "h": "물은 0도가 되면<br>얼음이 된다", "b": "물은 0도가 되면 얼기 시작해. 아주 작은 물 알갱이들이 서로 붙어 <em>얼음결정</em>이 되거든.", "steps": ["차갑게 하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P84(S,'art/84-s0.webp',X,Y,W,H,'m84a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"물이 얼어 생긴 얼음결정",'v28','middle');
    return ()=>U84(im,()=>show(g));}},
  {...{"k": "소금물", "h": "소금이 녹으면<br>얼기 어려워진다", "b": "소금은 눈 위의 얇은 물기에 녹아 <em>소금물</em>이 돼. 소금이 물 알갱이가 얼음으로 붙는 걸 막아.", "steps": ["소금 뿌리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P84(S,'art/84-s1.webp',X,Y,W,H,'m84b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈 위에 뿌린 소금 알갱이",'v28','middle');
    return ()=>U84(im,()=>show(g));}},
  {...{"k": "어는점", "h": "소금물은 0도보다<br>더 추워야 언다", "b": "그래서 0도보다 추워도 눈이 녹아 물이 돼. 소금이 많이 녹을수록 <em>어는점</em>이 더 내려가.", "steps": ["녹여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P84(S,'art/84-s2.webp',X,Y,W,H,'m84c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"소금이 닿아 녹은 눈길",'v28','middle');
    return ()=>U84(im,()=>show(g));}}],
 sum:{"lines": ["물은 0도가 되면<br>얼음이 된다.", "소금은 물이 얼음으로<br>붙는 걸 막는다.", "소금물은 0도보다<br>더 추워야 언다."], "words": [["얼음결정", "물 알갱이가 붙어 생긴<br>얼음 조각"], ["소금물", "소금이 녹아 있는 물"], ["어는점", "물이 얼기 시작하는 온도"]]},
 end:{...{"q": "아주 추운 날엔 왜 모래를 뿌릴까?", "a": "영하 9도쯤보다 추우면 소금이 잘 듣지 않거든. 모래는 녹이진 않아도 덜 미끄럽게 해 줘.", "h": "얼음 두 조각 중<br>하나에만 소금을<br>뿌려 비교해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P84(S,'art/84-end.webp',X,Y,W,H,'m84d',.3);
   return ()=>U84(im);}}};
})();
