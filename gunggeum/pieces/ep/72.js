(()=>{ /* 72. 헬륨 풍선 — tools/ep-build.py 가 pieces/src/72.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F72=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P72=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F72(S,id,x,y,w,h)},S);
const U72=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[72]={...{"day": "12월 30일", "topic": "헬륨 풍선", "cat": "공기", "field": "과학", "frame": "v2"},
 cover:{h:"헬륨 풍선은<br>왜 위로<br>떠오를까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/72-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"둥실 뜨는 풍선",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "공기의 무게", "h": "보이지 않는 공기도<br>무게가 있다", "b": "공기는 눈에 안 보이지만 <em>무게</em>가 있어. 1리터 우유갑만큼이 1그램 남짓이야.", "steps": ["달아 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P72(S,'art/72-s0.webp',X,Y,W,H,'m72a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"공기가 든 쪽으로 기운 막대",'v28','middle');
    return ()=>U72(im,()=>show(g));}},
  {...{"k": "가벼운 헬륨", "h": "헬륨은 공기보다<br>훨씬 가볍다", "b": "풍선 속 <em>헬륨</em>도 눈에 안 보이는 기체야. 같은 1리터가 0.2그램도 안 돼.", "steps": ["견줘 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P72(S,'art/72-s1.webp',X,Y,W,H,'m72b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"공기 풍선과 헬륨 풍선",'v28','middle');
    return ()=>U72(im,()=>show(g));}},
  {...{"k": "밀어 올리기", "h": "무거운 공기가<br>풍선을 밀어 올린다", "b": "물속에 누른 공이 쑥 솟는 것과 같아. 공기가 풍선을 위로 미는 이 힘이 <em>부력</em>이야.", "steps": ["띄워 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P72(S,'art/72-s2.webp',X,Y,W,H,'m72c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"물속에서 솟는 공과 뜨는 풍선",'v28','middle');
    return ()=>U72(im,()=>show(g));}}],
 sum:{"lines": ["보이지 않는 공기도<br>무게가 있다.", "헬륨은 공기보다<br>훨씬 가볍다.", "둘레의 공기가 풍선을<br>위로 밀어 올린다."], "words": [["기체", "공기처럼 모양 없이 퍼지는 것"], ["헬륨", "공기보다 훨씬 가벼운 기체"], ["부력", "물이나 공기가 위로 미는 힘"]]},
 end:{...{"q": "헬륨 풍선은 왜 하루이틀 뒤 가라앉을까?", "a": "헬륨 알갱이는 아주 작거든. 고무풍선의 작은 틈으로 조금씩 새어 나가.", "h": "물에 공을<br>꾹 눌렀다가<br>놓아 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P72(S,'art/72-end.webp',X,Y,W,H,'m72d',.3);
   return ()=>U72(im);}}};
})();
