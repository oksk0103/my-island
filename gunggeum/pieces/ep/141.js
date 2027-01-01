(()=>{ /* 141. 양털 — tools/ep-build.py 가 pieces/src/141.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F141=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P141=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F141(S,id,x,y,w,h)},S);
const U141=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[141]={...{"day": "2월 7일", "topic": "양털", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"양털은<br>왜<br>따뜻할까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/141-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"복슬복슬 양",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "털 한 가닥", "h": "양털 한 가닥은<br>꼬불꼬불하다", "b": "양털은 한 가닥 한 가닥이 <em>물결</em>처럼 굽어 있어. 그래서 만지면 폭신하고, 눌러도 다시 부풀어.", "steps": ["털 들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P141(S,'art/141-s0.webp',X,Y,W,H,'m141a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"물결처럼 굽은 양털 가닥",'v28','middle');
    return ()=>U141(im,()=>show(g));}},
  {...{"k": "공기 방", "h": "털 사이사이에<br>공기가 숨어 있다", "b": "꼬불꼬불한 털이 이리저리 엇갈리면 틈이 생겨. 그 틈이 모두 작은 <em>공기주머니</em>가 돼.", "steps": ["털 속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P141(S,'art/141-s1.webp',X,Y,W,H,'m141b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"방울로 나타낸 털 사이 공기",'v28','middle');
    return ()=>U141(im,()=>show(g));}},
  {...{"k": "공기 이불", "h": "갇힌 공기가<br>온기를 지킨다", "b": "털은 스스로 열을 내지 않아. 털에 갇힌 <em>공기</em>가 몸의 온기를 붙잡아 줘서 따뜻한 거야.", "steps": ["눈밭에 가기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P141(S,'art/141-s2.webp',X,Y,W,H,'m141c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈밭에서도 포근한 양",'v28','middle');
    return ()=>U141(im,()=>show(g));}}],
 sum:{"lines": ["양털 한 가닥은 물결처럼<br>꼬불꼬불하다.", "엇갈린 털 사이에<br>공기가 갇힌다.", "갇힌 공기가 몸의 온기를<br>지켜 줘서 따뜻하다."], "words": [["공기주머니", "공기가 들어 있는<br>작은 틈"], ["온기", "따뜻한 기운"], ["엇갈리다", "서로 어긋나게 겹치다"]]},
 end:{...{"q": "양털은 안 깎으면 계속 자랄까?", "a": "농장 양은 대부분 계속 자라. 여섯 해나 숨어 지낸 양은 양복 스무 벌쯤 만들 털이 나왔대!", "h": "털장갑을 끼고<br>손이 따뜻해지는지<br>느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P141(S,'art/141-end.webp',X,Y,W,H,'m141d',.3);
   return ()=>U141(im);}}};
})();
