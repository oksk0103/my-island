(()=>{ /* 113. 세계의 인사 — tools/ep-build.py 가 pieces/src/113.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F113=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P113=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F113(S,id,x,y,w,h)},S);
const U113=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[113]={...{"day": "1월 10일", "topic": "세계의 인사", "cat": "세계 이야기", "field": "국어", "frame": "v2"},
 cover:{h:"세계에선<br>어떻게<br>인사할까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/113-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"세계의 인사",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "일본", "h": "허리 굽혀<br>인사한다", "b": "일본에서는 허리를 굽혀 <em>절</em>하듯 인사해. 깊이 숙일수록 상대를 더 높인다는 뜻이래.", "steps": ["숙여 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P113(S,'art/113-s0.webp',X,Y,W,H,'m113a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"서로 고개 숙인 두루미",'v28','middle');
    return ()=>U113(im,()=>show(g));}},
  {...{"k": "태국", "h": "두 손을<br>모아 인사한다", "b": "태국에서는 두 손을 가슴 앞에 모으는 <em>와이</em>로 인사해. 상대를 존중하는 몸짓이야.", "steps": ["모아 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P113(S,'art/113-s1.webp',X,Y,W,H,'m113b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"고개 숙인 두 코끼리",'v28','middle');
    return ()=>U113(im,()=>show(g));}},
  {...{"k": "뉴질랜드", "h": "코를 맞대어<br>인사한다", "b": "뉴질랜드 <em>마오리</em> 사람들은 코를 맞대는 홍이로 인사해. 평화롭게 만났다는 뜻이래.", "steps": ["맞대 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P113(S,'art/113-s2.webp',X,Y,W,H,'m113c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"부리를 맞댄 키위새",'v28','middle');
    return ()=>U113(im,()=>show(g));}}],
 sum:{"lines": ["일본에서는 허리를<br>굽혀 인사한다.", "태국에서는 두 손을<br>가슴 앞에 모은다.", "마오리 사람들은 코를<br>맞대어 인사한다."], "words": [["절", "몸을 굽혀 하는 인사"], ["와이", "두 손을 모으는<br>태국 인사"], ["홍이", "코를 맞대는<br>마오리 인사"]]},
 end:{...{"q": "우리말 '안녕'은 무슨 뜻일까?", "a": "'안녕'은 걱정이나 탈 없이 편안하다는 뜻이야. 편안하냐고 묻는 인사지.", "h": "식구들과<br>고개 숙여<br>인사해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P113(S,'art/113-end.webp',X,Y,W,H,'m113d',.3);
   return ()=>U113(im);}}};
})();
