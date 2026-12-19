(()=>{ /* 67. 벌꿀 — tools/ep-build.py 가 pieces/src/67.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F67=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P67=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F67(S,id,x,y,w,h)},S);
const U67=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[67]={...{"day": "12월 25일", "topic": "벌꿀", "cat": "곤충", "field": "과학", "frame": "v2"},
 cover:{h:"벌은 꿀을<br>어떻게<br>만들까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/67-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"꿀벌",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "꽃꿀", "h": "꽃꿀을 빨아<br>꿀주머니에 담는다", "b": "꿀벌은 대롱 같은 혀로 달콤한 <em>꽃꿀</em>을 빨아. 몸속 <em>꿀주머니</em>에 담아 집으로 가져가.", "steps": ["꽃에 앉기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P67(S,'art/67-s0.webp',X,Y,W,H,'m67a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"꽃꿀을 빠는 꿀벌",'v28','middle');
    return ()=>U67(im,()=>show(g));}},
  {...{"k": "입에서 입", "h": "입에서 입으로<br>꽃꿀을 건넨다", "b": "집에 오면 꽃꿀을 다른 벌의 입에 건네줘. 벌에서 벌로 옮겨 가며 벌 입속의 <em>침</em>이 섞여.", "steps": ["건네주기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P67(S,'art/67-s1.webp',X,Y,W,H,'m67b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"꽃꿀 방울을 주고받는 벌",'v28','middle');
    return ()=>U67(im,()=>show(g));}},
  {...{"k": "말리기", "h": "날갯짓으로<br>물기를 말린다", "b": "꽃꿀은 물이 많아서 묽어. 벌들이 날개를 부쳐 물기를 날리면 끈적한 <em>꿀</em>이 돼.", "steps": ["날개 부치기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P67(S,'art/67-s2.webp',X,Y,W,H,'m67c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"벌집에 바람을 보내는 벌들",'v28','middle');
    return ()=>U67(im,()=>show(g));}}],
 sum:{"lines": ["꿀벌이 꽃꿀을 빨아<br>꿀주머니에 담는다.", "입에서 입으로<br>꽃꿀을 건넨다.", "날갯짓으로 말리면<br>끈적한 꿀이 된다."], "words": [["꽃꿀", "꽃이 만드는 달콤한 물"], ["꿀주머니", "꽃꿀을 담아 나르는 주머니"], ["꿀", "물기를 날려 끈적해진 꽃꿀"]]},
 end:{...{"q": "벌은 왜 꿀을 모아 둘까?", "a": "겨울에 먹을 양식이거든. 다 된 꿀은 벌집 재료인 밀랍으로 꼭 덮어 둬.", "h": "꿀을 숟가락으로<br>떠서 흐르는 걸<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P67(S,'art/67-end.webp',X,Y,W,H,'m67d',.3);
   return ()=>U67(im);}}};
})();
