(()=>{ /* 123. 얼음 밑 물고기 — tools/ep-build.py 가 pieces/src/123.json 에서 만든 파일. 고칠 때는 원고(JSON)를 고치고 다시 만든다 */
const F123=(S,id,x,y,w,h,b=26)=>{const d=el('defs',{},S),f=el('filter',{id:id+'f',x:'-20%',y:'-20%',width:'140%',height:'140%'},d);el('feGaussianBlur',{stdDeviation:b},f);const m=el('mask',{id,maskUnits:'userSpaceOnUse',x:x-60,y:y-60,width:w+120,height:h+120},d);el('rect',{x:x+b*1.2,y:y+b*1.2,width:w-b*2.4,height:h-b*2.4,rx:28,fill:'#fff',filter:`url(#${id}f)`},m);return `url(#${id})`;};
const P123=(S,src,x,y,w,h,id,op=1)=>el('image',{href:src,x,y,width:w,height:h,opacity:op,mask:F123(S,id,x,y,w,h)},S);
const U123=(im,done)=>play(1100,e=>im.setAttribute('opacity',(.3+.7*e).toFixed(2)),done);
EPX[123]={...{"day": "1월 20일", "topic": "얼음 밑 물고기", "cat": "날씨", "field": "과학", "frame": "v2"},
 cover:{h:"얼음 밑<br>물고기는<br>어떻게 살까?",draw(S){
   const P=el('g',{},S);el('image',{href:'art/123-cover.webp',x:800,y:104,width:640,height:560},P);
   tx(S,1120,712,"겨울 잉어",'v22m','middle');
   let on=false;return ()=>{if(on||calm())return;on=true;loop(S,t=>P.setAttribute('transform',`translate(0,${(4*Math.sin(t*.6)).toFixed(1)})`));};}},
 scenes:[
  {...{"k": "무거운 물", "h": "4도쯤인 물이<br>가장 무겁다", "b": "물은 <em>4도</em>쯤일 때 가장 무거워. 이 물이 가라앉아 모여서 깊은 바닥은 잘 얼지 않아.", "steps": ["바닥 보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P123(S,'art/123-s0.webp',X,Y,W,H,'m123a',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바닥은 얼지 않은 겨울 연못",'v28','middle');
    return ()=>U123(im,()=>show(g));}},
  {...{"k": "얼음 이불", "h": "얼음은 물 위에<br>떠서 덮어 준다", "b": "얼음은 물보다 가벼워서 위에 떠. <em>이불</em>처럼 덮여서 밑의 물이 천천히 식어.", "steps": ["얼음 덮기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P123(S,'art/123-s1.webp',X,Y,W,H,'m123b',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"연못 위를 덮은 얼음",'v28','middle');
    return ()=>U123(im,()=>show(g));}},
  {...{"k": "겨울 쉼", "h": "물고기는 바닥에서<br>겨울을 쉰다", "b": "물고기는 깊은 곳에 모여 거의 안 움직여. <em>심장</em>도 천천히 뛰고 먹이도 조금만 있으면 돼.", "steps": ["들여다보기"]},
   draw(S){const W=810,H=540,X=667,Y=112,im=P123(S,'art/123-s2.webp',X,Y,W,H,'m123c',.3);
    const g=grp(S,0);tx(g,X+W/2,Y+H+50,"바닥에 모여 쉬는 잉어들",'v28','middle');
    return ()=>U123(im,()=>show(g));}}],
 sum:{"lines": ["4도쯤인 물이 무거워<br>바닥에 모인다.", "얼음이 물 위에 떠서<br>이불처럼 덮는다.", "물고기는 바닥에서<br>천천히 겨울을 쉰다."], "words": [["4도", "물이 가장 무거워지는<br>차가운 온도"], ["가라앉다", "물 아래로 내려가다"], ["심장", "온몸에 피를 보내는 곳"]]},
 end:{...{"q": "물고기는 눈을 감고 잘까?", "a": "물고기는 거의 다 눈꺼풀이 없어. 그래서 눈을 뜬 채로 쉬어.", "h": "얼음 한 조각을<br>물에 띄워<br>살펴봐.", "btn": "답 보기"},
  draw(S){const W=780,H=520,X=724,Y=140,im=P123(S,'art/123-end.webp',X,Y,W,H,'m123d',.3);
   return ()=>U123(im);}}};
})();
