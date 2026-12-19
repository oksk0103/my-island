(()=>{ /* 63. 고양이 눈 — tools/ep-build.py 가 pieces/src/63.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F63=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P63=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F63(S,id,x,y,w,h)},S);
const U63=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[63]={...{"day": "12월 21일", "topic": "고양이 눈", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"고양이 눈은<br>왜 밤에<br>빛날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/63-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"밤의 고양이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "눈동자", "h": "어두우면 눈동자가<br>동그랗게 커진다", "b": "밝은 낮엔 고양이 눈동자가 가는 세로줄이야. 어두워지면 <em>동그랗게</em> 열려 약한 빛도 잘 봐.", "steps": ["어둡게 하기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P63(S,'art/63-s0.webp',X,Y,W,H,'m63a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"밝을 때와 어두울 때의 눈동자",'v28','middle');
    return ()=>U63(im,()=>show(g));}},
  {...{"k": "눈 속 거울", "h": "눈 안쪽 깊숙이<br>거울 막이 있다", "b": "빛을 느끼는 <em>망막</em> 바로 뒤에 거울 같은 막이 있어. 이 막을 <em>반사판</em>이라고 해.", "steps": ["눈 속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P63(S,'art/63-s1.webp',X,Y,W,H,'m63b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"망막 뒤에서 반짝이는 반사판",'v28','middle');
    return ()=>U63(im,()=>show(g));}},
  {...{"k": "돌아온 빛", "h": "빛이 되돌아 나와<br>눈이 반짝인다", "b": "반사판은 망막을 지나친 빛을 되비춰. 망막이 빛을 <em>한 번 더</em> 받고, 남은 빛은 눈 밖으로 나와 반짝반짝 빛나.", "steps": ["빛 비추기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P63(S,'art/63-s2.webp',X,Y,W,H,'m63c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"등불 빛을 되비추는 두 눈",'v28','middle');
    return ()=>U63(im,()=>show(g));}}],
 sum:{"lines": ["어두우면 눈동자가<br>동그랗게 커진다.", "망막 뒤에 거울 같은<br>반사판이 있다.", "반사판이 되비춘 빛이<br>밖으로 나와 반짝인다."], "words": [["눈동자", "빛이 눈으로 들어가는 길"], ["망막", "눈 안쪽에서 빛을 느끼는 막"], ["반사판", "망막 뒤에서 빛을 되비추는 막"]]},
 end:{...{"q": "사람 눈은 왜 밤에 안 빛날까?", "a": "사람 눈에는 반사판이 없거든. 망막 뒤 어두운 세포가 빛을 삼켜 버려.", "h": "밝은 곳과 어둑한 곳에서<br>거울 속 눈동자를<br>견줘 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P63(S,'art/63-end.webp',X,Y,W,H,'m63d',.3);
   return ()=>U63(im);}}};
})();
