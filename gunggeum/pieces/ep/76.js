(()=>{ /* 76. 눈 색깔 — tools/ep-build.py 가 pieces/src/76.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F76=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P76=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F76(S,id,x,y,w,h)},S);
const U76=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[76]={...{"day": "1월 3일", "topic": "눈 색깔", "cat": "빛", "field": "과학", "frame": "v2"},
 cover:{h:"눈은 왜<br>하얄까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/76-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"반짝 눈송이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "얼음 알갱이", "h": "눈은 작은 얼음<br>알갱이 덩어리다", "b": "눈송이는 아주 작은 <em>얼음결정</em> 수백 개가 모인 거야. 얼음 하나하나는 유리처럼 투명해.", "steps": ["확대해 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P76(S,'art/76-s0.webp',X,Y,W,H,'m76a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"투명한 얼음 알갱이들",'v28','middle');
    return ()=>U76(im,()=>show(g));}},
  {...{"k": "튕기는 빛", "h": "빛이 얼음 면에<br>부딪혀 튕긴다", "b": "얼음 알갱이는 울퉁불퉁 면이 많아. 빛이 그 면에 부딪혀 <em>사방으로</em> 튕겨 나가.", "steps": ["빛 비추기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P76(S,'art/76-s1.webp',X,Y,W,H,'m76b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"사방으로 튕기는 빛",'v28','middle');
    return ()=>U76(im,()=>show(g));}},
  {...{"k": "모든 색", "h": "모든 색 빛이<br>섞여 하얗다", "b": "햇빛엔 빨강, 파랑 같은 여러 색이 섞여 있어. 모든 색이 <em>골고루</em> 튕겨 오니 하얗게 보여.", "steps": ["눈밭 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P76(S,'art/76-s2.webp',X,Y,W,H,'m76c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"불빛에 반짝이는 눈 언덕",'v28','middle');
    return ()=>U76(im,()=>show(g));}}],
 sum:{"lines": ["눈은 투명한 얼음<br>알갱이가 모인 것이다.", "빛이 얼음 면에 부딪혀<br>사방으로 튕긴다.", "모든 색 빛이 골고루<br>튕겨 와 하얗게 보인다."], "words": [["얼음결정", "물이 얼어 생긴<br>작은 얼음 알갱이"], ["투명", "빛이 그대로 지나가<br>속이 비쳐 보이는 것"], ["햇빛", "여러 색 빛이<br>섞여 있는 빛"]]},
 end:{...{"q": "얼음 덩어리는 왜 투명할까?", "a": "덩어리 속에선 빛이 똑바로 지나가거든. 눈처럼 사방으로 안 튕겨.", "h": "투명한 얼음과<br>하얀 눈을<br>나란히 놓아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P76(S,'art/76-end.webp',X,Y,W,H,'m76d',.3);
   return ()=>U76(im);}}};
})();
