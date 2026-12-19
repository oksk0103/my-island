(()=>{ /* 112. 낮말은 새가 듣고 밤말은 쥐가 듣는다 — tools/ep-build.py 가 pieces/src/112.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F112=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P112=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F112(S,id,x,y,w,h)},S);
const U112=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[112]={...{"day": "1월 9일", "topic": "낮말은 새가 듣고 밤말은 쥐가 듣는다", "cat": "속담", "field": "국어", "frame": "v2"},
 cover:{h:"낮말은 새가<br>밤말은 쥐가<br>듣는다고?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/112-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"귀 기울인 쥐",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "낮말", "h": "낮말은<br>새가 듣는다", "b": "<em>낮말</em>은 낮에 하는 말이야. 이 속담은 낮에 한 말을 나뭇가지의 새가 듣는다고 해.", "steps": ["새 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P112(S,'art/112-s0.webp',X,Y,W,H,'m112a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"창가 감나무 가지의 참새",'v28','middle');
    return ()=>U112(im,()=>show(g));}},
  {...{"k": "밤말", "h": "밤말은<br>쥐가 듣는다", "b": "밤에 한 말은 쥐가 듣는대. 쥐는 어두운 곳을 좋아해서 주로 <em>밤</em>에 돌아다니거든.", "steps": ["쥐 찾기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P112(S,'art/112-s1.webp',X,Y,W,H,'m112b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"달밤 마루 밑의 생쥐",'v28','middle');
    return ()=>U112(im,()=>show(g));}},
  {...{"k": "말조심", "h": "아무도 없어도<br>말을 조심한다", "b": "듣는 이가 없어 보여도 말은 누군가 들을 수 있어. 그러니 어디서든 <em>말조심</em>하라는 뜻이야.", "steps": ["뜻 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P112(S,'art/112-s2.webp',X,Y,W,H,'m112c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"창 너머 말을 듣는 새와 쥐",'v28','middle');
    return ()=>U112(im,()=>show(g));}}],
 sum:{"lines": ["낮에 한 말은<br>새가 듣는다고 했다.", "쥐는 어두운 밤에<br>주로 돌아다닌다.", "아무도 없어 보여도<br>말은 조심한다."], "words": [["낮말", "낮에 하는 말"], ["밤말", "밤에 하는 말"], ["말조심", "말을 함부로 하지<br>않게 조심함"]]},
 end:{...{"q": "말조심 속담이 또 있을까?", "a": "‘발 없는 말이 천 리 간다’도 있어. 이 속담도 말을 조심하라고 할 때 써.", "h": "식구에게<br>고운 말 한마디를<br>건네 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P112(S,'art/112-end.webp',X,Y,W,H,'m112d',.3);
   return ()=>U112(im);}}};
})();
