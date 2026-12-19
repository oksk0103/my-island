(()=>{ /* 81. 빵이 부푸는 까닭 — tools/ep-build.py 가 pieces/src/81.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F81=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P81=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F81(S,id,x,y,w,h)},S);
const U81=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[81]={...{"day": "1월 8일", "topic": "빵이 부푸는 까닭", "cat": "먹을거리", "field": "과학", "frame": "v2"},
 cover:{h:"빵은 왜<br>부풀까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/81-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"갓 구운 빵",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "효모", "h": "반죽 속에<br>작은 생물이 산다", "b": "빵 반죽에 넣는 <em>효모</em>는 눈에 안 보일 만큼 작은 생물이야. 몸이 세포 하나뿐인데 살아 있어.", "steps": ["들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P81(S,'art/81-s0.webp',X,Y,W,H,'m81a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"반죽 속 아주 작은 효모",'v28','middle');
    return ()=>U81(im,()=>show(g));}},
  {...{"k": "기체 방울", "h": "효모가 당분을 먹고<br>기체를 내뿜는다", "b": "효모는 반죽 속 <em>당분</em>을 먹고 살아. 그러고는 <em>이산화탄소</em>라는 기체를 뿜어내.", "steps": ["먹이 주기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P81(S,'art/81-s1.webp',X,Y,W,H,'m81b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"효모가 내뿜는 기체 방울",'v28','middle');
    return ()=>U81(im,()=>show(g));}},
  {...{"k": "풍선 반죽", "h": "반죽이 풍선처럼<br>기체를 가둔다", "b": "밀가루 반죽은 <em>글루텐</em> 덕에 풍선처럼 늘어나. 기체 방울이 갇혀 커지니 반죽이 부풀어.", "steps": ["부풀리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P81(S,'art/81-s2.webp',X,Y,W,H,'m81c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"기체 방울로 부푼 반죽",'v28','middle');
    return ()=>U81(im,()=>show(g));}}],
 sum:{"lines": ["반죽 속 효모는<br>아주 작은 생물이다.", "효모는 당분을 먹고<br>기체를 내뿜는다.", "늘어나는 반죽이<br>기체를 가둬 부푼다."], "words": [["효모", "빵을 부풀리는 아주 작은 생물"], ["이산화탄소", "효모가 내뿜는 기체"], ["글루텐", "밀가루 반죽을 늘어나게 하는 것"]]},
 end:{...{"q": "빵 속 작은 구멍은 뭘까?", "a": "효모가 낸 기체 방울이 있던 자리야. 빵을 구우면 반죽이 굳어 구멍이 남아.", "h": "빵 한 조각을<br>찢어 속 구멍을<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P81(S,'art/81-end.webp',X,Y,W,H,'m81d',.3);
   return ()=>U81(im);}}};
})();
