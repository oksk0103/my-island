(()=>{ /* 106. 설렘 — tools/ep-build.py 가 pieces/src/106.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F106=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P106=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F106(S,id,x,y,w,h)},S);
const U106=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[106]={...{"day": "1월 4일", "topic": "설렘", "cat": "맞춤법", "field": "국어", "frame": "v2"},
 cover:{h:"설렘일까,<br>설레임일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/106-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"설레는 토끼",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "설레다", "h": "‘설레다’는<br>두근대는 마음이다", "b": "<em>설레다</em>는 마음이 들떠서 두근거린다는 뜻이야. 첫눈 오는 밤 같은 마음이지.", "steps": ["말해 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P106(S,'art/106-s0.webp',X,Y,W,H,'m106a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"첫눈에 잠 못 드는 토끼",'v28','middle');
    return ()=>U106(im,()=>show(g));}},
  {...{"k": "ㅁ 붙이기", "h": "받침이 없으면<br>‘ㅁ’만 붙인다", "b": "‘설레다’에서 ‘다’를 떼면 ‘설레’가 남아. 받침 없이 끝나니까 바로 <em>ㅁ</em>을 붙여 ‘설렘’이 돼.", "steps": ["붙여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P106(S,'art/106-s1.webp',X,Y,W,H,'m106b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"썰매 탈 채비를 하는 토끼",'v28','middle');
    return ()=>U106(im,()=>show(g));}},
  {...{"k": "설렘", "h": "‘설렘’이<br>바른 말이다", "b": "‘설레임’은 잘못된 말 ‘설레이다’에서 나온 꼴이야. 그러니 두근두근할 땐 <em>설렘</em>이라고 써.", "steps": ["바로 쓰기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P106(S,'art/106-s2.webp',X,Y,W,H,'m106c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"두근두근 첫 썰매",'v28','middle');
    return ()=>U106(im,()=>show(g));}}],
 sum:{"lines": ["‘설레다’는 들떠서<br>두근거린다는 뜻이다.", "받침 없이 끝나면<br>‘ㅁ’만 붙여 ‘설렘’이다.", "‘설레임’은 틀린 말이고<br>‘설렘’이 바른 말이다."], "words": [["설레다", "마음이 들떠서<br>두근거리다"], ["설렘", "설레는 마음"], ["만듦", "‘만들다’에 ‘ㅁ’을<br>붙인 말"]]},
 end:{...{"q": "‘만들다’에 ‘ㅁ’을 붙이면 어떻게 쓸까?", "a": "‘만듦’이라고 써. ㄹ 받침으로 끝나는 말도 ‘ㅁ’을 바로 붙이거든.", "h": "요즘 설레는<br>일 하나를<br>말해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P106(S,'art/106-end.webp',X,Y,W,H,'m106d',.3);
   return ()=>U106(im);}}};
})();
