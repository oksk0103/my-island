(()=>{ /* 99. 온돌 — tools/ep-build.py 가 pieces/src/99.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F99=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P99=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F99(S,id,x,y,w,h)},S);
const U99=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[99]={...{"day": "12월 28일", "topic": "온돌", "cat": "우리 문화", "field": "국어", "frame": "v2"},
 cover:{h:"온돌은<br>어떻게 방을<br>데울까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/99-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"불 지핀 아궁이",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "아궁이", "h": "아궁이에<br>불을 지핀다", "b": "<em>아궁이</em>는 불을 때는 곳이야. 그 위에 솥을 걸어서, 밥을 지으며 방도 함께 데웠어.", "steps": ["불 지피기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P99(S,'art/99-s0.webp',X,Y,W,H,'m99a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"솥을 걸고 불을 땐 아궁이",'v28','middle');
    return ()=>U99(im,()=>show(g));}},
  {...{"k": "고래", "h": "불길이 방 밑<br>고래를 지난다", "b": "방 밑에는 도랑 같은 길, <em>고래</em>가 있어. 불길이 지나가며 그 위에 덮인 돌 <em>구들장</em>을 데워.", "steps": ["방 밑 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P99(S,'art/99-s1.webp',X,Y,W,H,'m99b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"고래 위에 덮인 구들장",'v28','middle');
    return ()=>U99(im,()=>show(g));}},
  {...{"k": "굴뚝", "h": "연기는 굴뚝으로<br>빠져나간다", "b": "구들장이 뜨거워지면 방바닥 전체가 따뜻해져. 고래를 다 지난 연기는 <em>굴뚝</em>으로 빠져나가.", "steps": ["연기 따라가기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P99(S,'art/99-s2.webp',X,Y,W,H,'m99c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"굴뚝으로 나가는 흰 연기",'v28','middle');
    return ()=>U99(im,()=>show(g));}}],
 sum:{"lines": ["아궁이에 불을 때면<br>밥도 짓고 방도 데운다.", "불길이 고래를 지나며<br>구들장을 데운다.", "방바닥이 따뜻해지고<br>연기는 굴뚝으로 간다."], "words": [["아궁이", "불을 때는 곳"], ["고래", "방 밑으로 불길이 지나는 길"], ["구들장", "고래 위에 까는 얇고 넓은 돌"]]},
 end:{...{"q": "온돌방에서 가장 따뜻한 자리는?", "a": "아랫목이야. 구들장 위에 바르는 흙도 아랫목이 가장 두꺼워.", "h": "우리 집 바닥은<br>어디가 따뜻한지<br>발로 느껴 봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P99(S,'art/99-end.webp',X,Y,W,H,'m99d',.3);
   return ()=>U99(im);}}};
})();
