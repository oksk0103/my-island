(()=>{ /* 98. 별주부전 — tools/ep-build.py 가 pieces/src/98.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F98=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P98=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F98(S,id,x,y,w,h)},S);
const U98=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[98]={...{"day": "12월 27일", "topic": "별주부전", "cat": "옛이야기", "field": "국어", "frame": "v2"},
 cover:{h:"토끼는<br>어떻게<br>빠져나왔을까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/98-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"용궁에 간 토끼",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "자라의 꾐", "h": "자라가 토끼를<br>용궁으로 꾄다", "b": "용왕님 약에 쓸 토끼 간을 구하러 자라가 뭍에 왔어. 용궁에 가면 높은 <em>벼슬</em>을 준다며 토끼를 꾀었지.", "steps": ["따라가 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P98(S,'art/98-s0.webp',X,Y,W,H,'m98a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"토끼를 등에 태운 자라",'v28','middle');
    return ()=>U98(im,()=>show(g));}},
  {...{"k": "토끼의 꾀", "h": "토끼는 간을<br>두고 왔다고 한다", "b": "용궁에서 속은 줄 안 토끼는 얼른 <em>꾀</em>를 냈어. 간을 뭍에 두고 왔다고 둘러댔지.", "steps": ["꾀 내기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P98(S,'art/98-s1.webp',X,Y,W,H,'m98b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"용궁에서 꾀를 내는 토끼",'v28','middle');
    return ()=>U98(im,()=>show(g));}},
  {...{"k": "뭍으로", "h": "뭍에 닿자<br>숲으로 달아난다", "b": "용왕은 간을 가져오라며 자라와 토끼를 함께 보냈어. 뭍에 닿자 토끼는 숲속으로 <em>깡충</em> 달아났지.", "steps": ["달아나기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P98(S,'art/98-s2.webp',X,Y,W,H,'m98c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"숲으로 달아나는 토끼",'v28','middle');
    return ()=>U98(im,()=>show(g));}}],
 sum:{"lines": ["자라는 벼슬 얘기로<br>토끼를 용궁에 꾀었다.", "토끼는 간을 뭍에<br>두고 왔다고 둘러댔다.", "뭍에 닿자 토끼는<br>숲으로 달아났다."], "words": [["뭍", "물이 아닌 땅"], ["꾀", "일을 잘 풀어 내는<br>재치 있는 생각"], ["둘러대다", "그럴듯한 말로<br>꾸며 대다"]]},
 end:{...{"q": "이 이야기를 노래로도 부를까?", "a": "응, 판소리 <수궁가>로 불러. 판소리 다섯 마당 가운데 하나야.", "h": "토끼가 되어<br>둘러댈 말을<br>지어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P98(S,'art/98-end.webp',X,Y,W,H,'m98d',.3);
   return ()=>U98(im);}}};
})();
