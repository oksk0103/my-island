(()=>{ /* 102. 제야의 종 — tools/ep-build.py 가 pieces/src/102.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F102=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P102=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F102(S,id,x,y,w,h)},S);
const U102=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[102]={...{"day": "12월 31일", "topic": "제야의 종", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"새해 종은<br>왜 서른세 번<br>칠까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/102-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"보신각 종",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "종각", "h": "옛 서울은 종으로<br>때를 알렸다", "b": "옛날 서울 한가운데 <em>종각</em>에선 날마다 종을 두 번 쳤어. 성문을 닫고 여는 때를 알리는 신호였지.", "steps": ["종 치기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P102(S,'art/102-s0.webp',X,Y,W,H,'m102a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"해 질 녘 서울의 종각",'v28','middle');
    return ()=>U102(im,()=>show(g));}},
  {...{"k": "저녁 종", "h": "밤에는 종을<br>스물여덟 번 친다", "b": "밤 10시쯤 종이 <em>스물여덟</em> 번 울리면 성문이 닫혔어. 이 저녁 종을 인정이라고 불러.", "steps": ["문 닫기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P102(S,'art/102-s1.webp',X,Y,W,H,'m102b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"문이 꼭 닫힌 밤의 성문",'v28','middle');
    return ()=>U102(im,()=>show(g));}},
  {...{"k": "새벽 종", "h": "새벽에는 종을<br>서른세 번 친다", "b": "새벽 4시쯤 종이 <em>서른세</em> 번 울리면 여덟 성문이 열렸어. 새해 종도 새날을 여는 이 종처럼 33번 울린대.", "steps": ["문 열기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P102(S,'art/102-s2.webp',X,Y,W,H,'m102c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"새벽에 활짝 열린 성문",'v28','middle');
    return ()=>U102(im,()=>show(g));}}],
 sum:{"lines": ["옛 서울에선 종소리로<br>성문 여닫을 때를 알렸다.", "밤에는 종을 28번 쳐서<br>성문을 닫았다.", "새벽 종은 33번이고,<br>새해 종도 33번 친다."], "words": [["종각", "큰 종을 매달아 둔 집"], ["인정", "밤에 성문을 닫는<br>스물여덟 번의 종"], ["파루", "새벽에 성문을 여는<br>서른세 번의 종"]]},
 end:{...{"q": "제야의 종은 언제부터 쳤을까?", "a": "보신각 제야의 종 행사는 1953년부터 이어졌어. 자정이 되면 종이 33번 울려 새해를 알려.", "h": "새해 종소리를<br>식구들과<br>함께 세어 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P102(S,'art/102-end.webp',X,Y,W,H,'m102d',.3);
   return ()=>U102(im);}}};
})();
