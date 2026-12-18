(()=>{ /* 71. 개의 코 — tools/ep-build.py 가 pieces/src/71.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F71=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P71=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F71(S,id,x,y,w,h)},S);
const U71=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[71]={...{"day": "12월 29일", "topic": "개의 코", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"개는 왜<br>냄새를<br>잘 맡을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/71-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"킁킁 강아지",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "냄새 세포", "h": "냄새 세포가<br>훨씬 많다", "b": "냄새를 알아채는 <em>세포</em>가 사람 코엔 600만 개쯤 있어. 개 코에는 많게는 3억 개나 있대.", "steps": ["냄새 맡기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P71(S,'art/71-s0.webp',X,Y,W,H,'m71a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"온갖 냄새를 알아채는 코",'v28','middle');
    return ()=>U71(im,()=>show(g));}},
  {...{"k": "젖은 코", "h": "촉촉한 코에<br>냄새가 달라붙는다", "b": "개 코는 늘 <em>촉촉해</em>. 냄새 알갱이는 젖은 곳에 더 잘 붙어서, 코가 냄새를 잘 붙잡아.", "steps": ["가까이 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P71(S,'art/71-s1.webp',X,Y,W,H,'m71b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"물기로 반짝이는 코",'v28','middle');
    return ()=>U71(im,()=>show(g));}},
  {...{"k": "두 갈래 길", "h": "숨길과 냄새길이<br>따로 있다", "b": "코로 들어온 공기는 <em>둘로</em> 나뉘어. 하나는 숨 쉬는 길, 하나는 냄새만 맡는 길로 가.", "steps": ["코 속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P71(S,'art/71-s2.webp',X,Y,W,H,'m71c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"파란 숨길과 노란 냄새길",'v28','middle');
    return ()=>U71(im,()=>show(g));}}],
 sum:{"lines": ["개 코에는 냄새 세포가<br>훨씬 많다.", "촉촉한 코가 냄새<br>알갱이를 붙잡는다.", "숨길과 냄새길이<br>따로 나 있다."], "words": [["냄새 세포", "냄새를 알아채는 아주 작은 세포"], ["냄새 알갱이", "공기에 떠다니는<br>냄새의 작은 알갱이"], ["냄새길", "코 속에서 냄새만 맡는 길"]]},
 end:{...{"q": "개 코 옆의 가는 틈은 뭘까?", "a": "내쉰 숨이 빠져나가는 길이야. 덕분에 새 냄새가 코로 계속 들어온대.", "h": "눈을 감고<br>귤 냄새를<br>킁킁 맡아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P71(S,'art/71-end.webp',X,Y,W,H,'m71d',.3);
   return ()=>U71(im);}}};
})();
