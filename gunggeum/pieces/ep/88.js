(()=>{ /* 88. 해의 온도 — tools/ep-build.py 가 pieces/src/88.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F88=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P88=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F88(S,id,x,y,w,h)},S);
const U88=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[88]={...{"day": "1월 15일", "topic": "해의 온도", "cat": "하늘", "field": "과학", "frame": "v2"},
 cover:{h:"해는 얼마나<br>뜨거울까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/88-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"빛나는 해",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "해의 겉", "h": "해의 겉은 쇠도<br>녹일 만큼 뜨겁다", "b": "해의 겉은 <em>5500도</em>쯤이야. 단단한 쇠 열쇠도 거기 가면 줄줄 녹아 버려.", "steps": ["겉 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P88(S,'art/88-s0.webp',X,Y,W,H,'m88a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"해의 겉에서 녹는 쇠 열쇠",'v28','middle');
    return ()=>U88(im,()=>show(g));}},
  {...{"k": "해의 속", "h": "가운데 속은<br>훨씬 더 뜨겁다", "b": "해의 한가운데는 <em>1500만</em> 도쯤이야. 겉보다 훨씬 훨씬 더 뜨거운 곳이지.", "steps": ["속 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P88(S,'art/88-s1.webp',X,Y,W,H,'m88b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"하얗게 빛나는 해의 속",'v28','middle');
    return ()=>U88(im,()=>show(g));}},
  {...{"k": "가스 공", "h": "해는 불이 아니라<br>빛나는 가스 공이다", "b": "해는 촛불처럼 타는 게 아니야. 뜨거운 <em>가스</em> 공 속에서 작은 알갱이가 서로 붙으며 빛을 내.", "steps": ["빛 만들기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P88(S,'art/88-s2.webp',X,Y,W,H,'m88c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"알갱이가 붙으며 나는 빛",'v28','middle');
    return ()=>U88(im,()=>show(g));}}],
 sum:{"lines": ["해의 겉은 5500도쯤으로<br>쇠도 녹일 만큼 뜨겁다.", "해의 가운데 속은<br>1500만 도쯤이다.", "해는 알갱이가 붙으며<br>빛나는 가스 공이다."], "words": [["겉", "물건의 바깥 부분"], ["가스", "공기처럼 모양 없이<br>퍼지는 것"], ["맨눈", "안경이나 도구 없이<br>그냥 보는 눈"]]},
 end:{...{"q": "해는 얼마나 클까?", "a": "해는 폭이 지구의 100배쯤이야. 지구를 한 줄로 100개쯤 놓아야 해의 끝에서 끝까지 닿아.", "h": "해를 맨눈으로<br>보지 말고, 햇볕을<br>손등에 느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P88(S,'art/88-end.webp',X,Y,W,H,'m88d',.3);
   return ()=>U88(im);}}};
})();
