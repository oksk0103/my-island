(()=>{ /* 74. 중력 — tools/ep-build.py 가 pieces/src/74.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F74=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P74=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F74(S,id,x,y,w,h)},S);
const U74=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[74]={...{"day": "1월 1일", "topic": "중력", "cat": "힘", "field": "과학", "frame": "v2"},
 cover:{h:"우리는 왜<br>지구에서<br>안 떨어질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/74-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"둥근 지구",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "끌어당김", "h": "물체는 서로<br>끌어당긴다", "b": "무게가 있는 것은 모두 서로 끌어당겨. 이 힘을 <em>중력</em>이라고 해.", "steps": ["당겨 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P74(S,'art/74-s0.webp',X,Y,W,H,'m74a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"서로 끌어당기는 지구와 달",'v28','middle');
    return ()=>U74(im,()=>show(g));}},
  {...{"k": "큰 지구", "h": "무거울수록<br>세게 당긴다", "b": "더 무거운 것일수록 중력이 세. 아주 무거운 <em>지구</em>는 우리를 땅 쪽으로 꼭 붙잡고 있어.", "steps": ["사과 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P74(S,'art/74-s1.webp',X,Y,W,H,'m74b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"땅으로 떨어지는 사과",'v28','middle');
    return ()=>U74(im,()=>show(g));}},
  {...{"k": "아래쪽", "h": "아래는 지구<br>가운데 쪽이다", "b": "지구는 모든 것을 <em>가운데</em> 쪽으로 당겨. 그래서 지구 반대편에서도 아래는 늘 땅 쪽이야.", "steps": ["반대편 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P74(S,'art/74-s2.webp',X,Y,W,H,'m74c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"지구 곳곳에 선 집과 나무",'v28','middle');
    return ()=>U74(im,()=>show(g));}}],
 sum:{"lines": ["무게가 있는 것은<br>서로 끌어당긴다.", "무거운 지구는<br>우리를 세게 당긴다.", "지구는 모든 것을<br>가운데 쪽으로 당긴다."], "words": [["중력", "무게 있는 것끼리<br>서로 당기는 힘"], ["아래", "지구 가운데 쪽"], ["반대편", "지구 위 정반대 자리"]]},
 end:{...{"q": "달에서는 왜 더 높이 뛸 수 있을까?", "a": "달은 지구보다 훨씬 가벼워서 중력이 약해. 그래서 6배쯤 높이 뛸 수 있어.", "h": "공을 살짝<br>던져 올리고<br>어디로 오는지 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P74(S,'art/74-end.webp',X,Y,W,H,'m74d',.3);
   return ()=>U74(im);}}};
})();
