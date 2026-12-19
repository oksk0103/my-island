(()=>{ /* 65. 번개와 천둥 — tools/ep-build.py 가 pieces/src/65.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F65=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P65=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F65(S,id,x,y,w,h)},S);
const U65=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[65]={...{"day": "12월 23일", "topic": "번개와 천둥", "cat": "날씨", "field": "과학", "frame": "v2"},
 cover:{h:"천둥은 왜<br>번개보다<br>늦게 올까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/65-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"번개 치는 구름",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "천둥", "h": "번개가 공기를<br>달궈 천둥이 난다", "b": "번개가 지나가면 공기가 뜨거워져 갑자기 <em>부풀어</em>. 그때 나는 큰 소리가 천둥이야.", "steps": ["번개 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P65(S,'art/65-s0.webp',X,Y,W,H,'m65a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"번개 둘레로 부푸는 공기",'v28','middle');
    return ()=>U65(im,()=>show(g));}},
  {...{"k": "빠르기", "h": "빛은 소리보다<br>훨씬 빠르다", "b": "빛은 1초에 <em>30만</em> 킬로미터쯤 가. 소리는 1초에 340미터쯤 가서 훨씬 느려.", "steps": ["견줘 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P65(S,'art/65-s1.webp',X,Y,W,H,'m65b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"번쩍, 먼저 닿은 번개 빛",'v28','middle');
    return ()=>U65(im,()=>show(g));}},
  {...{"k": "초 세기", "h": "천둥은 3초에<br>1킬로미터쯤 온다", "b": "그래서 천둥이 늦게 들려. 번개를 보고 <em>초</em>를 세어 봐. 3초마다 1킬로미터쯤 떨어진 거야.", "steps": ["초 세기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P65(S,'art/65-s2.webp',X,Y,W,H,'m65c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"창밖 멀리서 번쩍이는 번개",'v28','middle');
    return ()=>U65(im,()=>show(g));}}],
 sum:{"lines": ["번개가 공기를 달궈<br>천둥소리가 난다.", "빛은 소리보다<br>훨씬 빠르다.", "천둥은 3초에<br>1킬로미터쯤 온다."], "words": [["천둥", "번개가 칠 때 나는 큰 소리"], ["빠르기", "1초에 얼마나 멀리 가는지"], ["킬로미터", "1000미터를 묶은 길이"]]},
 end:{...{"q": "천둥은 얼마나 멀리까지 들릴까?", "a": "보통 15킬로미터쯤까지 들려. 그보다 멀면 번개가 보여도 소리는 잘 안 들려.", "h": "번개가 번쩍하면<br>집 안에서 초를<br>세어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P65(S,'art/65-end.webp',X,Y,W,H,'m65d',.3);
   return ()=>U65(im);}}};
})();
