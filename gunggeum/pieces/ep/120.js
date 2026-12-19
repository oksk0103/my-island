(()=>{ /* 120. 까치밥 — tools/ep-build.py 가 pieces/src/120.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F120=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P120=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F120(S,id,x,y,w,h)},S);
const U120=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[120]={...{"day": "1월 17일", "topic": "까치밥", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"감나무에<br>감을 왜<br>남겨 둘까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/120-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"눈 쌓인 감",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "늦가을", "h": "감은 가을에<br>붉게 익는다", "b": "감나무 열매는 9월에서 10월쯤 익어. 잎이 다 지면 가지에 남은 <em>붉은</em> 감이 참 예뻐.", "steps": ["감 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P120(S,'art/120-s0.webp',X,Y,W,H,'m120a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"붉은 감이 달린 늦가을 감나무",'v28','middle');
    return ()=>U120(im,()=>show(g));}},
  {...{"k": "텃새", "h": "까치는 겨울에도<br>마을에 산다", "b": "까치는 철 따라 떠나지 않고 한곳에 사는 <em>텃새</em>야. 그런데 추운 겨울엔 먹을 게 모자라.", "steps": ["까치 찾기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P120(S,'art/120-s1.webp',X,Y,W,H,'m120b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"눈 쌓인 돌담 위의 까치",'v28','middle');
    return ()=>U120(im,()=>show(g));}},
  {...{"k": "까치밥", "h": "가지 끝 감은<br>새들의 몫이다", "b": "옛사람들은 감을 딸 때 몇 개를 가지 끝에 남겨 뒀어. 겨울 새들 먹으라고 남긴 <em>까치밥</em>이야.", "steps": ["나눠 먹기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P120(S,'art/120-s2.webp',X,Y,W,H,'m120c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"까치밥을 먹는 까치와 직박구리",'v28','middle');
    return ()=>U120(im,()=>show(g));}}],
 sum:{"lines": ["감은 가을에<br>붉게 익는다.", "까치는 겨울에도<br>마을에 사는 텃새다.", "남겨 둔 감은 겨울<br>새들의 까치밥이다."], "words": [["까치밥", "새들 먹으라고 남긴 감"], ["텃새", "철 따라 떠나지 않는 새"], ["가지 끝", "나뭇가지의 맨 끝"]]},
 end:{...{"q": "까치가 울면 무슨 일이 생긴대?", "a": "아침에 까치가 울면 반가운 사람이 온다는 말이 전해져. 그래서 까치를 반가운 새로 여겼대.", "h": "창밖 나무에<br>어떤 새가<br>오는지 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P120(S,'art/120-end.webp',X,Y,W,H,'m120d',.3);
   return ()=>U120(im);}}};
})();
