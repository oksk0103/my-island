(()=>{ /* 119. 호랑이도 제 말 하면 온다 — tools/ep-build.py 가 pieces/src/119.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F119=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P119=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F119(S,id,x,y,w,h)},S);
const U119=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[119]={...{"day": "1월 16일", "topic": "호랑이도 제 말 하면 온다", "cat": "속담", "field": "국어", "frame": "v2"},
 cover:{h:"호랑이도<br>제 말 하면<br>온다고?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/119-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"고개 갸웃 호랑이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "제 말", "h": "제 얘기를 하면<br>호랑이가 온다", "b": "<em>제</em> 말은 ‘자기 이야기’라는 뜻이야. 호랑이 이야기를 하면 그 호랑이가 온다는 속담이지.", "steps": ["귀 기울이기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P119(S,'art/119-s0.webp',X,Y,W,H,'m119a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바위 뒤에서 엿보는 호랑이",'v28','middle');
    return ()=>U119(im,()=>show(g));}},
  {...{"k": "딱 그때", "h": "말하던 이가<br>마침 나타난다", "b": "누구 얘기를 하는데 <em>마침</em> 그 이가 오면 이 말을 써. 꼭 그때 나타나는 거지.", "steps": ["문 열어 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P119(S,'art/119-s1.webp',X,Y,W,H,'m119b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"문 앞에 딱 나타난 호랑이",'v28','middle');
    return ()=>U119(im,()=>show(g));}},
  {...{"k": "속담 뜻", "h": "없는 사람 말은<br>조심한다", "b": "없는 사람 이야기를 <em>함부로</em> 하지 말자는 뜻으로도 써. 들어도 괜찮은 말만 하자는 거지.", "steps": ["뜻 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P119(S,'art/119-s2.webp',X,Y,W,H,'m119c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"매화 아래 사이좋은 친구들",'v28','middle');
    return ()=>U119(im,()=>show(g));}}],
 sum:{"lines": ["제 말은 자기<br>이야기라는 뜻이다.", "말하던 이가 마침<br>나타날 때 쓴다.", "없는 사람 이야기는<br>함부로 하지 않는다."], "words": [["제", "‘저의’를 줄인 말"], ["마침", "어떤 일이 꼭 그때"], ["함부로", "생각 없이 마구"]]},
 end:{...{"q": "호랑이를 옛날엔 뭐라고 불렀을까?", "a": "원래 우리말로는 ‘범’이라 불렀어. ‘호랑이’는 나중에 생긴 말이래.", "h": "멀리 사는<br>식구 자랑을<br>한 가지 해 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P119(S,'art/119-end.webp',X,Y,W,H,'m119d',.3);
   return ()=>U119(im);}}};
})();
