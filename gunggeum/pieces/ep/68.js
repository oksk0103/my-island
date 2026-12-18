(()=>{ /* 68. 팝콘 — tools/ep-build.py 가 pieces/src/68.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F68=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P68=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F68(S,id,x,y,w,h)},S);
const U68=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[68]={...{"day": "12월 26일", "topic": "팝콘", "cat": "먹을거리", "field": "과학", "frame": "v2"},
 cover:{h:"팝콘은<br>왜 펑<br>터질까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/68-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"팝콘 한 통",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "알갱이 속", "h": "알갱이 속에<br>물이 숨어 있다", "b": "팝콘 옥수수 알갱이 속엔 물이 조금 들어 있어. 단단한 <em>껍질</em>이 빈틈없이 감싸고 있지.", "steps": ["속 들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P68(S,'art/68-s0.webp',X,Y,W,H,'m68a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"반으로 가른 알갱이 속 물방울",'v28','middle');
    return ()=>U68(im,()=>show(g));}},
  {...{"k": "뜨거운 김", "h": "물이 김이 되어<br>안에서 밀어낸다", "b": "뜨거워지면 속의 물이 <em>김</em>으로 변해. 갇힌 김이 안에서 세게 미는 힘이 <em>압력</em>이야.", "steps": ["불 켜 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P68(S,'art/68-s1.webp',X,Y,W,H,'m68b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"껍질 안에 꽉 찬 뜨거운 김",'v28','middle');
    return ()=>U68(im,()=>show(g));}},
  {...{"k": "펑!", "h": "껍질이 터지며<br>속이 뒤집힌다", "b": "180도쯤 되면 껍질이 못 버티고 펑 터져. 속에 있던 <em>녹말</em>이 부풀면서 뒤집혀 하얀 팝콘이 돼.", "steps": ["터뜨려 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P68(S,'art/68-s2.webp',X,Y,W,H,'m68c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"껍질이 갈라지며 부푼 팝콘",'v28','middle');
    return ()=>U68(im,()=>show(g));}}],
 sum:{"lines": ["알갱이 속에 물이<br>조금 들어 있다.", "물이 김이 되어<br>껍질을 안에서 민다.", "껍질이 터지며<br>녹말이 부풀어 뒤집힌다."], "words": [["김", "물이 뜨거워져 공기처럼 된 것"], ["압력", "갇힌 김이 안에서 미는 힘"], ["녹말", "알갱이 속에 든 부드러운 속살"]]},
 end:{...{"q": "안 터진 알갱이는 왜 남을까?", "a": "껍질에 금이 가면 김이 새어 나가. 물이 너무 적어도 미는 힘이 모자라 못 터져.", "h": "팝콘 한 알에서<br>갈라진 껍질을<br>찾아봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P68(S,'art/68-end.webp',X,Y,W,H,'m68d',.3);
   return ()=>U68(im);}}};
})();
