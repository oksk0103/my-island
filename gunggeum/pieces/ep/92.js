(()=>{ /* 92. 북극곰 털 — tools/ep-build.py 가 pieces/src/92.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F92=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P92=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F92(S,id,x,y,w,h)},S);
const U92=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[92]={...{"day": "1월 19일", "topic": "북극곰 털", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"북극곰 털은<br>정말<br>하얀색일까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/92-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"눈나라 북극곰",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "털 한 가닥", "h": "털 한 가닥은<br>투명하다", "b": "북극곰 털 한 가닥은 유리처럼 <em>투명</em>해. 털에는 색깔을 내는 <em>색소</em>가 없거든.", "steps": ["털 들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P92(S,'art/92-s0.webp',X,Y,W,H,'m92a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"햇빛이 비치는 투명한 털",'v28','middle');
    return ()=>U92(im,()=>show(g));}},
  {...{"k": "속 빈 털", "h": "속 빈 털이<br>빛을 흩뜨린다", "b": "털 속은 대부분 <em>공기</em>가 든 빈 공간이야. 빛이 그 속에서 이리저리 흩어져서 털이 하얗게 보여.", "steps": ["빛 비추기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P92(S,'art/92-s1.webp',X,Y,W,H,'m92b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"속 빈 털 안에서 흩어지는 빛",'v28','middle');
    return ()=>U92(im,()=>show(g));}},
  {...{"k": "까만 피부", "h": "털 아래 피부는<br>까만색이다", "b": "털 아래 피부는 <em>까만색</em>이야. 까만 코와 발바닥이 그 피부인데, 햇볕의 열을 잘 받는다고 봐.", "steps": ["발바닥 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P92(S,'art/92-s2.webp',X,Y,W,H,'m92c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"까만 코와 까만 발바닥",'v28','middle');
    return ()=>U92(im,()=>show(g));}}],
 sum:{"lines": ["북극곰 털 한 가닥은<br>색소 없이 투명하다.", "속 빈 털이 빛을 흩뜨려<br>하얗게 보인다.", "털 아래 피부는<br>까만색이다."], "words": [["투명", "속이 훤히 비쳐 보이는 것"], ["색소", "색깔을 내는 물질"], ["피부", "몸 겉을 감싼 살갗"]]},
 end:{...{"q": "아기 북극곰 피부도 까말까?", "a": "갓 태어난 아기 곰은 분홍 피부야. 서너 달쯤 지나면 까맣게 바뀌어.", "h": "검은 종이와<br>흰 종이를 햇볕에<br>두고 만져 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P92(S,'art/92-end.webp',X,Y,W,H,'m92d',.3);
   return ()=>U92(im);}}};
})();
