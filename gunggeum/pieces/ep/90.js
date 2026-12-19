(()=>{ /* 90. 솜사탕 — tools/ep-build.py 가 pieces/src/90.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F90=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P90=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F90(S,id,x,y,w,h)},S);
const U90=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[90]={...{"day": "1월 17일", "topic": "솜사탕", "cat": "먹을거리", "field": "과학", "frame": "v2"},
 cover:{h:"솜사탕은<br>어떻게<br>만들어질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/90-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"분홍 솜사탕",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "녹이기", "h": "가운데 통에서<br>설탕이 녹는다", "b": "가운데 작은 통이 설탕을 아주 뜨겁게 데워. 그러면 하얀 알갱이가 녹아서 <em>끈적한</em> 액체로 바뀌어.", "steps": ["데우기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P90(S,'art/90-s0.webp',X,Y,W,H,'m90a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"설탕이 녹는 가운데 통",'v28','middle');
    return ()=>U90(im,()=>show(g));}},
  {...{"k": "빙글빙글", "h": "통이 돌며<br>녹은 설탕을 뿜는다", "b": "통이 아주 빠르게 돌면 녹은 설탕이 바깥으로 밀려나. 그리고 통 둘레의 <em>작은</em> 구멍마다 가늘게 쭉쭉 뿜어져 나와.", "steps": ["돌리기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P90(S,'art/90-s1.webp',X,Y,W,H,'m90b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"빙글 돌며 뿜어지는 설탕",'v28','middle');
    return ()=>U90(im,()=>show(g));}},
  {...{"k": "설탕 실", "h": "공기에 식어<br>가는 실로 굳는다", "b": "뿜어진 설탕은 공기에 닿자마자 식어서 굳어. 머리카락 굵기쯤인 <em>가닥</em>이 잔뜩 모이면 폭신한 솜사탕이 돼.", "steps": ["모으기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P90(S,'art/90-s2.webp',X,Y,W,H,'m90c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"가닥이 모여 생긴 솜사탕",'v28','middle');
    return ()=>U90(im,()=>show(g));}}],
 sum:{"lines": ["가운데 통이 설탕을<br>뜨겁게 녹인다.", "빠르게 도는 통이<br>작은 구멍으로 뿜는다.", "공기에 식은 설탕이<br>가는 실로 굳는다."], "words": [["녹다", "단단한 것이 열을 받아<br>흐르게 되는 것"], ["굳다", "흐르던 것이<br>단단해지는 것"], ["가닥", "실처럼 가늘고 긴 줄"]]},
 end:{...{"q": "솜사탕은 왜 물에 금방 녹을까?", "a": "가는 가닥이라 물에 닿는 곳이 아주 넓거든. 그래서 설탕 알갱이보다 훨씬 빨리 녹아.", "h": "찬물 두 컵에<br>설탕과 솜사탕을<br>넣어 견줘 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P90(S,'art/90-end.webp',X,Y,W,H,'m90d',.3);
   return ()=>U90(im);}}};
})();
