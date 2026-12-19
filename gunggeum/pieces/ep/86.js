(()=>{ /* 86. 박쥐 — tools/ep-build.py 가 pieces/src/86.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F86=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P86=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F86(S,id,x,y,w,h)},S);
const U86=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[86]={...{"day": "1월 13일", "topic": "박쥐", "cat": "동물", "field": "과학", "frame": "v2"},
 cover:{h:"박쥐는<br>깜깜한 데서<br>어떻게 날까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/86-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"밤하늘 박쥐",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "높은 소리", "h": "박쥐는 아주 높은<br>소리를 낸다", "b": "박쥐는 입이나 코로 높은 소리를 내보내. 너무 높아서 사람 귀엔 안 들리는 <em>초음파</em>야.", "steps": ["소리 내기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P86(S,'art/86-s0.webp',X,Y,W,H,'m86a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"높은 소리를 내보내는 박쥐",'v28','middle');
    return ()=>U86(im,()=>show(g));}},
  {...{"k": "메아리", "h": "소리가 부딪혀<br>되돌아온다", "b": "소리는 나뭇가지 같은 물건에 부딪히면 튕겨 나와. 박쥐 귀로 돌아온 이 소리가 <em>메아리</em>야.", "steps": ["들어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P86(S,'art/86-s1.webp',X,Y,W,H,'m86b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"나뭇가지에서 돌아오는 소리",'v28','middle');
    return ()=>U86(im,()=>show(g));}},
  {...{"k": "소리 지도", "h": "메아리로 길을<br>알아낸다", "b": "메아리가 빨리 오면 가깝고, 늦게 오면 멀어. 그래서 <em>깜깜해도</em> 길을 척척 찾아 날아.", "steps": ["날아 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P86(S,'art/86-s2.webp',X,Y,W,H,'m86c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"동굴 속을 날아가는 박쥐",'v28','middle');
    return ()=>U86(im,()=>show(g));}}],
 sum:{"lines": ["박쥐는 입이나 코로<br>높은 소리를 낸다.", "소리가 물건에 부딪혀<br>메아리로 돌아온다.", "메아리를 듣고<br>어둠 속 길을 찾는다."], "words": [["초음파", "사람 귀엔 안 들리는<br>아주 높은 소리"], ["메아리", "부딪혀 되돌아온 소리"], ["반향정위", "메아리로 물건의<br>자리를 알아내는 것"]]},
 end:{...{"q": "박쥐는 눈이 안 보일까?", "a": "아니, 박쥐도 눈으로 볼 수 있어. 깜깜할 때는 소리로 길을 찾는 거야.", "h": "욕실에서<br>손뼉을 치고<br>울림을 들어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P86(S,'art/86-end.webp',X,Y,W,H,'m86d',.3);
   return ()=>U86(im);}}};
})();
