(()=>{ /* 77. 나비 탈바꿈 — tools/ep-build.py 가 pieces/src/77.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F77=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P77=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F77(S,id,x,y,w,h)},S);
const U77=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[77]={...{"day": "1월 4일", "topic": "나비 탈바꿈", "cat": "곤충", "field": "과학", "frame": "v2"},
 cover:{h:"애벌레는<br>어떻게<br>나비가 될까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/77-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"초록 애벌레",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "애벌레", "h": "애벌레는 먹고<br>또 먹으며 큰다", "b": "애벌레가 할 일은 먹고 자라는 거야. 크면서 <em>허물</em>을 벗고, 다 크면 가만히 <em>번데기</em>가 돼.", "steps": ["잎 먹기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P77(S,'art/77-s0.webp',X,Y,W,H,'m77a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"잎을 갉아 먹는 애벌레",'v28','middle');
    return ()=>U77(im,()=>show(g));}},
  {...{"k": "번데기 속", "h": "번데기 속에서<br>몸이 풀어진다", "b": "번데기 속 애벌레 몸은 거의 다 풀어져. 날개, 다리가 될 세포 무리만 <em>그대로</em> 남아.", "steps": ["속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P77(S,'art/77-s1.webp',X,Y,W,H,'m77b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"번데기 속 반짝이는 변화",'v28','middle');
    return ()=>U77(im,()=>show(g));}},
  {...{"k": "새 몸", "h": "남은 세포가<br>나비 몸을 짓는다", "b": "그 세포 무리가 풀어진 몸을 <em>영양분</em> 삼아 쑥쑥 자라. 날개, 다리, 눈이 새로 생겨 나비가 돼.", "steps": ["나비 짓기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P77(S,'art/77-s2.webp',X,Y,W,H,'m77c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"번데기 속에 접힌 나비",'v28','middle');
    return ()=>U77(im,()=>show(g));}}],
 sum:{"lines": ["애벌레는 먹고 자라<br>번데기가 된다.", "번데기 속에서<br>애벌레 몸이 풀어진다.", "남은 세포 무리가<br>나비 몸을 새로 짓는다."], "words": [["허물", "자라면서 벗는<br>몸의 껍질"], ["번데기", "나비가 되기 전<br>움직이지 않는 때"], ["세포", "몸을 이루는<br>아주 작은 조각"]]},
 end:{...{"q": "갓 나온 나비는 왜 바로 못 날까?", "a": "새 날개가 아직 젖어 있고 접혀 있거든. 날개를 쫙 펴서 굳을 때까지 기다려.", "h": "종이 나비를<br>접었다 펴며<br>날개를 펼쳐 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P77(S,'art/77-end.webp',X,Y,W,H,'m77d',.3);
   return ()=>U77(im);}}};
})();
