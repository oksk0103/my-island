(()=>{ /* 66. 바닷물 — tools/ep-build.py 가 pieces/src/66.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F66=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P66=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F66(S,id,x,y,w,h)},S);
const U66=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[66]={...{"day": "12월 24일", "topic": "바닷물", "cat": "바다", "field": "과학", "frame": "v2"},
 cover:{h:"바닷물은<br>왜 짤까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/66-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"출렁이는 파도",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "빗물과 바위", "h": "빗물이 바위를<br>조금씩 녹인다", "b": "빗물에는 공기 속 기체가 조금 녹아 있어. 그래서 바위를 살살 녹여 <em>소금기</em>를 꺼내.", "steps": ["비 내리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P66(S,'art/66-s0.webp',X,Y,W,H,'m66a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바위산에 내리는 비",'v28','middle');
    return ()=>U66(im,()=>show(g));}},
  {...{"k": "강물", "h": "강이 소금기를<br>바다로 나른다", "b": "소금기는 냇물과 강을 따라 바다로 흘러가. 강물엔 소금기가 아주 적어 <em>짠맛</em>이 안 나.", "steps": ["강 따라가기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P66(S,'art/66-s1.webp',X,Y,W,H,'m66b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"산에서 바다까지 흐르는 강",'v28','middle');
    return ()=>U66(im,()=>show(g));}},
  {...{"k": "증발", "h": "물만 날아가고<br>소금은 남는다", "b": "바닷물이 <em>증발</em>하면 물만 하늘로 올라가. 소금은 남아 오래오래 모여서 짠 거야.", "steps": ["햇볕 쬐기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P66(S,'art/66-s2.webp',X,Y,W,H,'m66c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"햇볕에 물만 올라가는 바다",'v28','middle');
    return ()=>U66(im,()=>show(g));}}],
 sum:{"lines": ["빗물이 바위를 녹여<br>소금기를 꺼낸다.", "강이 소금기를<br>바다로 실어 나른다.", "물만 증발하고<br>소금은 바다에 남는다."], "words": [["소금기", "물에 녹아 있는 짠 것"], ["증발", "물이 김이 되어<br>공기 속으로 가는 것"], ["바닷물", "소금이 녹아 있는<br>바다의 물"]]},
 end:{...{"q": "바다에서 온 비는 왜 안 짤까?", "a": "바닷물이 증발할 때 소금은 남고 물만 올라가거든. 그래서 빗물은 안 짜.", "h": "접시에 소금물을<br>며칠 말리며<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P66(S,'art/66-end.webp',X,Y,W,H,'m66d',.3);
   return ()=>U66(im);}}};
})();
